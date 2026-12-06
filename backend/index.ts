import express, {type Express, type Request, type Response} from 'express';
import cors from "cors";
import si from "systeminformation"
import {readFileSync} from 'node:fs';

const app: Express = express();

app.use(express.json())
app.use(cors({
    origin: "http://localhost:4200"
}))

app.get('/name', async (req: Request, res: Response) => {
    const osInfo = await si.osInfo();
    res.json(osInfo.hostname.split(".")[0]);
});

app.get('/uptime', async (req: Request, res: Response) => {
    const time = await si.time();
    res.json(time.uptime);
});

app.get('/system', async (req: Request, res: Response) => {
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

app.get('/resources', async (req: Request, res: Response) => {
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

app.get('/services', async (req: Request, res: Response) => {
    const {version: pm2Version} = JSON.parse(
            readFileSync(new URL('./node_modules/pm2/package.json', import.meta.url), 'utf8'),
    );
    res.json({
        pm2: {
            version: pm2Version,
            status: pm2Version ? "online" : "offline"
        },
        vaultwarden: {
            version: "1.0.0",
            status: "offline"
        }
    });
});

app.get('/temp', async (req: Request, res: Response) => {
    const temp = await si.cpuTemperature();
    res.json(temp.main || 0);
});


app.listen(8080, () => {
    console.log(`Example app listening on port ${8080}`)
})
