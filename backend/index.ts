import express, {type Express, type NextFunction, type Request, type Response} from 'express';
import cors from "cors";
import si from "systeminformation"
import {getDockerServices, getPm2Services} from "./src/services.ts"
import bcrypt from "bcrypt";
import "dotenv/config"
import session from "express-session";
import rateLimit from "express-rate-limit";

if (!process.env.SESSION_SECRET?.trim()) {
    throw new Error('.env is incomplete.');
}

const useRateLimit = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 20,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: { error: "Too many login attempts. Please try again later." },
});

const app: Express = express();

app.use(express.json())

app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: function (req) {
        return {
            path: "/",
            httpOnly: true,
            secure: req.secure || false,
            maxAge: parseInt(process.env.SESSION_DURATION || `${3600000}`),
            sameSite: "lax"
        };
    },
}))

app.use(cors({
    origin: process.env.CORS_ORIGIN || "http://localhost:4200",
    credentials: true
}))

declare module 'express-session' {
    export interface SessionData {
        username: string | null;
    }
}

function isAuthenticated(req: Request, res: Response, next: NextFunction) {
    if (req.session.username) next();
    else return res.status(401).send({ onmessage: "Not authentified" });
}

app.get('/name', isAuthenticated, async (req: Request, res: Response) => {
    const osInfo = await si.osInfo();
    res.json(osInfo.hostname.split(".")[0]);
});

app.get('/uptime', isAuthenticated, async (req: Request, res: Response) => {
    const time = await si.time();
    res.json(time.uptime);
});

app.get('/system', isAuthenticated, async (req: Request, res: Response) => {
    const osInfo = await si.osInfo();
    const cpu = await si.cpu();
    const memory = await si.mem();
    const disks = await si.diskLayout();
    const net = await si.networkInterfaces();

    res.json({
        os: `${osInfo.distro} ${osInfo.codename}`,
        cpu: `${cpu.manufacturer} ${cpu.brand}`,
        mem: `${Math.floor(memory.total / 1000000)}`,
        disks: disks.map((d) => ({name: d.name, capacity: Math.floor(d.size / 1000000000)})),
        ips: net.map((n) => n.ip4)
    });
});

app.get('/resources', isAuthenticated, async (req: Request, res: Response) => {
    const cpu = await si.currentLoad();
    const temp = await si.cpuTemperature();
    const memory = await si.mem();
    const disks = await si.fsSize();

    res.json([
        {
            name: 'Memory',
            value: Math.floor(memory.available / 10000000) / 100,
            subtext: 'Gigabytes',
        },
        {
            name: 'CPU',
            value: Math.floor(cpu.currentLoad * 10) / 10,
            subtext: '%',
        },
        {
            name: 'Temp',
            value: temp.main || "N/A",
            subtext: '°C',
        },
        {
            name: 'Storage',
            value: disks[0].use,
            subtext: '%',
        }
    ]);
});

app.get('/services', isAuthenticated, async (req: Request, res: Response) => {
    const results = await Promise.allSettled([getPm2Services(), getDockerServices()]);
    const services = results.flatMap((r) => (r.status === "fulfilled" ? r.value : []));
    res.json(services);
});

app.get('/temp', isAuthenticated, async (req: Request, res: Response) => {
    const temp = await si.cpuTemperature();
    res.json(temp.main || 0);
});


app.post("/login", useRateLimit, async (req: Request, res: Response) => {
    const {username, password} = req.body ?? {};

    if (!process.env.USERNAME || !process.env.PASSWORD) return res.status(401).json({message: "Invalid credentials"});
    if (!username || !password) return res.status(401).json({message: "Invalid credentials"});

    if (username !== process.env.USERNAME) return res.status(401).json({message: "Invalid credentials"});

    let passGood = await bcrypt.compare(password, process.env.PASSWORD)

    if (!passGood) return res.status(401).json({message: "Invalid credentials"})

    req.session.regenerate(function (err) {
        if (err) return res.status(500).json({message: "Internal server error."})

        req.session.username = req.body.username;

        req.session.save(function (err) {
            if (err) return res.status(500).json({message: "Internal server error."})
            res.status(200).send({message: "Logged in"});
        });
    });
})

app.post("/logout", isAuthenticated, async (req: Request, res: Response) => {
    req.session.username = null;
    req.session.save(function (err) {
        if (err) return res.status(500).json({message: "Internal server error."})

        req.session.regenerate(function (err) {
            if (err) return res.status(500).json({message: "Internal server error."})
            res.status(200).send({message: "Logged out"});
        });
    })
})

app.listen(process.env.PORT || 8080, () => {
    console.log(`Example app listening on port ${process.env.PORT || 8080}`)
})
