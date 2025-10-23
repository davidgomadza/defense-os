import type { LucideIcon } from 'lucide-react';
import { Shield, Bug, ShieldAlert, BrainCircuit, Lock, Network, Laptop, Smartphone, Tablet, Home, Server, Globe2, Crosshair, Flame, Cog } from 'lucide-react';

export type Status = 'online' | 'warning' | 'critical' | 'offline';

export type SecurityModule = {
  id: string;
  name: string;
  icon: LucideIcon;
  status: Status;
};

export const securityModulesData: SecurityModule[] = [
  { id: 'firewall', name: 'Firewall Defense', icon: Shield, status: 'online' },
  { id: 'antimalware', name: 'Anti-Malware', icon: Bug, status: 'online' },
  { id: 'ids', name: 'Intrusion Detection', icon: ShieldAlert, status: 'online' },
  { id: 'ai', name: 'AI Behavioral', icon: BrainCircuit, status: 'warning' },
  { id: 'encryption', name: 'Encryption Engine', icon: Lock, status: 'online' },
  { id: 'network', name: 'Network Shield', icon: Network, status: 'online' },
];

export type ProtectedDevice = {
  id: string;
  name: string;
  icon: LucideIcon;
  status: 'Protected' | 'Monitoring' | 'Secured' | 'Monitored';
};

export const protectedDevicesData: ProtectedDevice[] = [
    { id: 'computer', name: 'Computer', icon: Laptop, status: 'Protected' },
    { id: 'smartphone', name: 'Smartphone', icon: Smartphone, status: 'Protected' },
    { id: 'tablet', name: 'Tablet', icon: Tablet, status: 'Protected' },
    { id: 'iot', name: 'IoT Devices', icon: Home, status: 'Monitoring' },
    { id: 'server', name: 'Servers', icon: Server, status: 'Secured' },
    { id: 'network', name: 'Network', icon: Globe2, status: 'Monitored' },
];

export const securityFeaturesData = [
    { id: 'proactive', label: 'Proactive Attack' },
    { id: 'quarantine', label: 'Auto-Quarantine' },
    { id: 'ai-hunt', label: 'AI Threat Hunting' },
    { id: 'zeroday', label: 'Zero-Day Protection' },
    { id: 'deepweb', label: 'Deep Web Monitor' },
    { id: 'quantum', label: 'Quantum Encryption' },
    { id: 'biometric', label: 'Biometric Security' },
];

export const deviceTypesData = [
    { id: 'mobile', label: 'Smartphones' },
    { id: 'desktop', label: 'Computers' },
    { id: 'server', label: 'Servers' },
    { id: 'iot', label: 'IoT Devices' },
];

export const initialLogs = [
    '[SYSTEM] All protection modules operational - God-tier security active',
    '[IDS/IPS] Behavioral analysis running - 89 intrusion attempts blocked',
    '[ANTIMALWARE] Real-time protection active - 234 malware samples detected',
    '[NETWORK] Deep packet inspection enabled - monitoring 342 connections',
    '[ENCRYPTION] AES-256 + Quantum-resistant algorithms active',
    '[AI-DEFENSE] Machine learning threat detection online',
    '[FIREWALL] Advanced packet filtering active - 2,847 threats blocked',
    '[SYSTEM] TWO/NGI Security System Database 7628429 Initialized',
];
