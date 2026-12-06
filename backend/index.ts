import express, { type Express, type Request, type Response } from 'express';
import cors from "cors";
import si from "systeminformation"

const app: Express = express();

app.use(express.json())
app.use(cors({
  origin: "http://localhost:4200"
}))

app.get('/name', async (req: Request, res: Response) => {
  const osInfo = await si.osInfo();
  res.json(osInfo.hostname.split(".")[0]);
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
    disks: disks.map((d) => ({ name: d.name, capacity: Math.floor(d.size / 1000000000)})),
    ips: net.map((n) => n.ip4)
  });
});

app.listen(8080, () => {
  console.log(`Example app listening on port ${8080}`)
})
