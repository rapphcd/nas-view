import pm2 from "pm2";
import Docker from "dockerode";

type ServiceInfo = {
    name: string;
    source: "pm2" | "docker";
    status: string;
    cpu: number;
    memory: number;
    version?: string;
    uptime: number;
}

const docker = new Docker({socketPath: "/var/run/docker.sock"});

async function pm2List(): Promise<pm2.ProcessDescription[]> {
    return new Promise((resolve, reject) => {
        pm2.connect((err) => {
            if (err) return;
            pm2.list((err, list) => {
                pm2.disconnect();
                if (err) reject(err);
                resolve(list)
            });
        });
    })
}

export async function getPm2Services(): Promise<ServiceInfo[]> {
    const list = await pm2List();
    return list.map((p) => ({
        name: p.name ?? "unknown",
        source: "pm2",
        status: p.pm2_env?.status ?? "unknown",
        cpu: p.monit?.cpu ?? 0,
        memory: Math.floor((p.monit?.memory ?? 0) / 10000000) / 100,
        version: (p.pm2_env as any)?.version,
        uptime: p.pm2_env?.status === "online" && p.pm2_env.pm_uptime ? Math.floor((Date.now() - p.pm2_env.pm_uptime) / 1000) : 0,
    }));
}

export async function getDockerServices(): Promise<ServiceInfo[]> {
    const containers = await docker.listContainers();
    return Promise.all(containers.map(async (c) => {
        const container = docker.getContainer(c.Id);
        const [stats, info] = await Promise.all([container.stats({stream: false}), container.inspect(),]);
        const cpuDelta = stats.cpu_stats.cpu_usage.total_usage - stats.precpu_stats.cpu_usage.total_usage;
        const sysDelta = stats.cpu_stats.system_cpu_usage - stats.precpu_stats.system_cpu_usage;
        const cpu = sysDelta > 0 ? (cpuDelta / sysDelta) * (stats.cpu_stats.online_cpus ?? 1) * 100 : 0;

        return {
            name: c.Names[0].replace("/", ""),
            source: "docker" as const,
            status: c.State,
            cpu: Math.round(cpu * 10) / 10,
            memory: Math.floor((stats.memory_stats.usage ?? 0) / 10000000) / 100,
            version: c.Image.split(":")[1] ?? "latest",
            uptime: Math.floor((Date.now() - new Date(info.State.StartedAt).getTime()) / 1000),
        };
    }));
}