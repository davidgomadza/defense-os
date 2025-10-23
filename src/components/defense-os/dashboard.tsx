
'use client';

import React, { useState, useCallback, type FC, type ReactNode } from 'react';
import { analyzeThreatsAction } from '@/app/actions';
import { useToast } from "@/hooks/use-toast";
import { 
  securityModulesData,
  protectedDevicesData,
  securityFeaturesData,
  deviceTypesData,
  initialLogs,
  type SecurityModule,
  type Status
} from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from '@/components/ui/switch';
import { 
  AlertTriangle, Flame, Shield, Server, Laptop, Smartphone, Tablet, Home, Globe2, Cog, Crosshair, Loader2, Lock, type LucideIcon
} from 'lucide-react';
import { cn } from '@/lib/utils';

const Panel: FC<{ title: string; icon: LucideIcon; children: ReactNode; className?: string }> = ({ title, icon: Icon, children, className }) => (
  <Card className={cn("bg-card/80 backdrop-blur-sm border-primary/20 shadow-lg shadow-primary/5 h-full", className)}>
    <CardHeader className="flex flex-row items-center justify-center space-x-2 pb-2 text-primary">
      <Icon className="h-5 w-5" />
      <CardTitle className="text-lg font-headline text-center">{title}</CardTitle>
    </CardHeader>
    <CardContent className="flex flex-col h-full">{children}</CardContent>
  </Card>
);

const statusStyles: Record<Status, string> = {
  online: "bg-green-500",
  warning: "bg-yellow-500",
  critical: "bg-red-500",
  offline: "bg-gray-500",
};

export function Dashboard() {
  const { toast } = useToast();
  const [logs, setLogs] = useState<string[]>(initialLogs);
  const [counters, setCounters] = useState({ blocked: 2847, quarantined: 156, intrusions: 89, malware: 234 });
  const [securityModules, setSecurityModules] = useState<SecurityModule[]>(securityModulesData);
  const [featureToggles, setFeatureToggles] = useState(securityFeaturesData.reduce((acc, f) => ({ ...acc, [f.id]: true }), {}));
  const [deviceToggles, setDeviceToggles] = useState(deviceTypesData.reduce((acc, d) => ({ ...acc, [d.id]: true }), {}));
  const [isAiLoading, setIsAiLoading] = useState(false);

  const addLog = useCallback((message: string, type = 'SYSTEM') => {
    const timestamp = new Date().toLocaleTimeString();
    setLogs(prev => [`[${timestamp}] [${type}] ${message}`, ...prev].slice(0, 100));
  }, []);

  const handleToggleModule = (id: string, name: string) => {
    setSecurityModules(prev => prev.map(m => {
      if (m.id === id) {
        const newStatus = m.status === 'offline' ? 'online' : 'offline';
        addLog(`${name} system ${newStatus === 'online' ? 'ENABLED' : 'DISABLED'}`, 'CONFIG');
        if (newStatus === 'offline') addLog(`WARNING: ${name} protection disabled`, 'ALERT');
        return { ...m, status: newStatus };
      }
      return m;
    }));
  };

  const handleToggleFeature = (id: string, label: string) => {
    setFeatureToggles(prev => {
        const newState = !prev[id as keyof typeof prev];
        addLog(`Feature ${label} ${newState ? 'ENABLED' : 'DISABLED'}`, 'CONFIG');
        return {...prev, [id]: newState};
    });
  };

  const handleToggleDevice = (id: string, label: string) => {
    setDeviceToggles(prev => {
        const newState = !prev[id as keyof typeof prev];
        addLog(`Device type ${label} now ${newState ? 'PROTECTED' : 'UNPROTECTED'}`, 'DEVICE');
        return {...prev, [id]: newState};
    });
  };

  const handleEmergencyLockdown = () => {
    addLog('EMERGENCY LOCKDOWN INITIATED', 'CRITICAL');
    addLog('All network connections terminated', 'NETWORK');
    toast({ title: "🚨 EMERGENCY LOCKDOWN 🚨", description: "System entering defensive mode.", variant: "destructive" });
  };
  
  const handleProactiveDefense = () => {
    addLog('PROACTIVE DEFENSE MODE ACTIVATED', 'DEFENSE');
    addLog('Scanning for potential threats to neutralize', 'AI');
    toast({ title: "⚔️ ATTACK MODE ⚔️", description: "Counter-attack protocols online." });
    setTimeout(() => {
        const newThreats = Math.floor(Math.random() * 15) + 5;
        setCounters(prev => ({...prev, blocked: prev.blocked + newThreats}));
        addLog(`Proactive scan complete: ${newThreats} pre-emptive strikes executed`, 'DEFENSE');
    }, 2000);
  };
  
  const handleSystemRestore = () => {
    addLog('Restoring all systems to optimal configuration', 'SYSTEM');
    setSecurityModules(prev => prev.map(m => ({ ...m, status: m.id === 'ai' ? 'warning' : 'online' })));
    toast({ title: "System Restore", description: "All systems restored to default." });
  };

  const handleFullScan = () => {
    addLog('Initiating comprehensive system scan...', 'SCAN');
    let progress = 0;
    const interval = setInterval(() => {
        progress += 25;
        addLog(`Scan progress: ${progress}%`, 'SCAN');
        if (progress >= 100) {
            clearInterval(interval);
            const newThreats = Math.floor(Math.random() * 20) + 5;
            setCounters(prev => ({ ...prev, malware: prev.malware + newThreats, quarantined: prev.quarantined + newThreats }));
            addLog(`SCAN COMPLETE: ${newThreats} threats neutralized`, 'SUCCESS');
            toast({ title: "Scan Complete", description: `${newThreats} new threats found and quarantined.` });
        }
    }, 800);
  };

  const handleDeepAnalysis = async () => {
    addLog('Beginning deep behavioral threat analysis...', 'AI');
    addLog('Cross-referencing with global threat intelligence', 'INTEL');
    setIsAiLoading(true);

    const logHistory = logs.slice(0, 20).join('\n');
    const result = await analyzeThreatsAction(logHistory);
    
    if (result.success && result.data) {
        addLog('Deep analysis complete.', 'AI');
        if (result.data.anomalies.length > 0) {
            addLog(`Anomalies detected: ${result.data.anomalies.join(', ')}`, 'ALERT');
            addLog(`Recommendations: ${result.data.recommendations}`, 'RECOMMENDATION');
        } else {
            addLog('No anomalies detected in current log data.', 'SUCCESS');
        }
    } else {
        addLog(result.error || 'Deep analysis failed.', 'ERROR');
    }
    setIsAiLoading(false);
  };

  return (
    <div className="min-h-screen flex flex-col p-4 gap-4">
      <header className="text-center py-4 px-6 bg-black/50 border-b-2 border-primary/50 shadow-lg shadow-primary/10 rounded-lg">
        <h1 className="font-headline text-3xl md:text-5xl text-primary animate-glow flex items-center justify-center gap-4">
          <Shield size={48} /> TWO/NGI DEFENSE SYSTEM
        </h1>
        <p className="text-accent font-code mt-1">Database 7628429 | God-Tier Security Enhancement</p>
        <div className="mt-2 text-sm font-code flex justify-center gap-4">
            <span>Status: <span className="text-primary font-bold">OPERATIONAL</span></span>
            <span>Threat Level: <span className="text-yellow-400 font-bold">MODERATE</span></span>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 flex-grow">
        <div className="lg:col-span-3">
            <Panel title="System Status" icon={Crosshair}>
                <div className="space-y-3 p-2">
                    {securityModules.map(module => (
                        <div key={module.id} className="bg-primary/5 p-3 rounded-lg border border-primary/10 flex items-center justify-between hover:bg-primary/10 transition-colors">
                            <div className="flex items-center gap-3">
                                <div className={cn("w-3 h-3 rounded-full animate-pulse", statusStyles[module.status])}></div>
                                <module.icon className="h-5 w-5 text-primary" />
                                <span className="font-medium text-foreground/80">{module.name}</span>
                            </div>
                            <Switch checked={module.status !== 'offline'} onCheckedChange={() => handleToggleModule(module.id, module.name)} />
                        </div>
                    ))}
                </div>
                <div className="mt-auto p-2">
                    <h4 className="font-headline text-md text-destructive text-center mb-2">EMERGENCY CONTROLS</h4>
                    <div className="grid grid-cols-1 gap-2">
                        <Button variant="destructive" className="w-full" onClick={handleEmergencyLockdown}><Lock className="mr-2 h-4 w-4" /> LOCKDOWN ALL</Button>
                        <Button variant="outline" className="w-full border-yellow-500/50 text-yellow-500 hover:bg-yellow-500/10 hover:text-yellow-400" onClick={handleProactiveDefense}><Flame className="mr-2 h-4 w-4" /> ATTACK MODE</Button>
                        <Button variant="outline" className="w-full" onClick={handleSystemRestore}>RESTORE</Button>
                    </div>
                </div>
            </Panel>
        </div>

        <div className="lg:col-span-6">
            <Panel title="Threat Analysis Center" icon={AlertTriangle}>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-2">
                    {(Object.keys(counters) as (keyof typeof counters)[]).map(key => (
                      <Card key={key} className="bg-primary/5 text-center p-3">
                          <p className="text-2xl font-bold text-destructive font-code">{counters[key].toLocaleString()}</p>
                          <p className="text-xs text-accent capitalize">{key.replace(/([A-Z])/g, ' $1')}</p>
                      </Card>
                    ))}
                </div>
                <div className="grid grid-cols-2 gap-2 p-2 my-2">
                    <Button onClick={handleFullScan}>Full System Scan</Button>
                    <Button onClick={handleDeepAnalysis} disabled={isAiLoading}>
                        {isAiLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                        Deep Analysis
                    </Button>
                    <Button onClick={() => addLog('Downloading latest security updates...', 'UPDATE')}>Update Defenses</Button>
                    <Button variant="destructive" onClick={() => addLog('MASS QUARANTINE PROTOCOL ACTIVATED', 'QUARANTINE')}>Quarantine All</Button>
                </div>
                <h4 className="font-headline text-md text-primary px-2 mt-2">Protected Devices</h4>
                <div className="grid grid-cols-3 md:grid-cols-6 gap-2 p-2">
                    {protectedDevicesData.map(device => (
                        <Card key={device.id} className="bg-primary/5 p-3 text-center hover:bg-primary/10 transition-colors cursor-pointer" onClick={() => addLog(`Scanning ${device.name}...`, 'DEVICE')}>
                            <device.icon className="h-6 w-6 text-accent mx-auto mb-1" />
                            <p className="text-xs font-medium">{device.name}</p>
                            <p className="text-xs text-primary">{device.status}</p>
                        </Card>
                    ))}
                </div>
                <pre className="font-code text-xs p-3 m-2 h-48 overflow-y-auto bg-black/50 rounded-md border border-primary/20">
                    <code>{logs.slice(0, 20).join('\n')}</code>
                </pre>
            </Panel>
        </div>

        <div className="lg:col-span-3">
            <Panel title="Configuration" icon={Cog}>
                <div className="p-2 space-y-4">
                    <div className="bg-primary/5 p-3 rounded-lg border border-primary/10">
                        <h4 className="font-headline text-md text-primary mb-2">Defense Level</h4>
                        <Select defaultValue="godtier">
                            <SelectTrigger className="w-full bg-input border-primary/20 text-primary">
                                <SelectValue placeholder="Select level" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="standard">Standard Defense</SelectItem>
                                <SelectItem value="enhanced">Enhanced Protection</SelectItem>
                                <SelectItem value="maximum">Maximum Security</SelectItem>
                                <SelectItem value="godtier">God-Tier Defense</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="bg-primary/5 p-3 rounded-lg border border-primary/10">
                        <h4 className="font-headline text-md text-primary mb-2">Security Features</h4>
                        <div className="space-y-2">
                            {securityFeaturesData.map(feature => (
                                <div key={feature.id} className="flex items-center justify-between text-sm">
                                    <label>{feature.label}</label>
                                    <Switch checked={featureToggles[feature.id as keyof typeof featureToggles]} onCheckedChange={() => handleToggleFeature(feature.id, feature.label)} />
                                </div>
                            ))}
                        </div>
                    </div>
                     <div className="bg-primary/5 p-3 rounded-lg border border-primary/10">
                        <h4 className="font-headline text-md text-primary mb-2">Device Types</h4>
                        <div className="space-y-2">
                            {deviceTypesData.map(device => (
                                <div key={device.id} className="flex items-center justify-between text-sm">
                                    <label>{device.label}</label>
                                    <Switch checked={deviceToggles[device.id as keyof typeof deviceToggles]} onCheckedChange={() => handleToggleDevice(device.id, device.label)} />
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
                 <div className="mt-auto p-2 grid grid-cols-2 gap-2">
                    <Button variant="outline" className="w-full" onClick={() => addLog('Exporting current system configuration...', 'CONFIG')}>EXPORT CONFIG</Button>
                    <Button variant="outline" className="w-full border-yellow-500/50 text-yellow-500 hover:bg-yellow-500/10 hover:text-yellow-400" onClick={() => addLog('Configuration reset to default values.', 'CONFIG')}>RESET</Button>
                </div>
            </Panel>
        </div>
      </div>
    </div>
  );
}

    