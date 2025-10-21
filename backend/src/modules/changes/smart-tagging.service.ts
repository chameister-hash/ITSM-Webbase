import { Injectable } from '@nestjs/common';

@Injectable()
export class SmartTaggingService {
  private readonly tagKeywords = {
    // Payment Services
    'PromptPay': ['promptpay', 'pp', 'qr payment'],
    'ISO8583': ['iso8583', 'iso 8583'],
    'ISO20022': ['iso20022', 'iso 20022'],
    'CFR': ['cfr', 'check truncation'],
    'NSW': ['nsw', 'national switch'],
    'ICS': ['ics', 'inter-bank'],
    'Bulk Payment': ['bulk payment', 'bulk transfer'],
    'APN': ['apn', 'any id'],
    'ATM Switching': ['atm switch', 'atm'],
    'Local Switching': ['local switch'],
    'PromptBiz': ['promptbiz', 'business payment'],

    // Platform/Infrastructure
    'Network': ['network', 'lan', 'wan', 'vlan'],
    'Firewall': ['firewall', 'fw', 'fortinet', 'checkpoint'],
    'F5': ['f5', 'waf', 'load balancer', 'big-ip'],
    'ACI': ['aci', 'cisco aci'],
    'Storage': ['storage', 'san', 'nas'],
    'Exadata': ['exadata', 'exa'],
    'Database': ['database', 'db', 'oracle', 'postgres', 'mysql'],
    'ESXi': ['esxi', 'vmware', 'vsphere'],
    'OpenShift': ['openshift', 'opc', 'ocp', 'okd'],
    'OS Patch': ['os patch', 'security patch', 'windows update', 'linux patch'],
    'Security': ['security', 'vulnerability', 'cve'],

    // Change Operations
    'DR Test': ['dr test', 'disaster recovery', 'failover test'],
    'Failover': ['failover', 'fail over', 'switchover'],
    'Rollback': ['rollback', 'roll back', 'revert'],
    'Upgrade': ['upgrade', 'version upgrade'],
    'Patch': ['patch', 'hotfix', 'update'],
    'Configuration': ['config', 'configuration', 'parameter change'],
    'Migration': ['migration', 'migrate', 'move'],
  };

  extractTags(title: string, description?: string): string[] {
    const text = `${title || ''} ${description || ''}`.toLowerCase();
    const tags = new Set<string>();

    for (const [tag, keywords] of Object.entries(this.tagKeywords)) {
      for (const keyword of keywords) {
        if (text.includes(keyword.toLowerCase())) {
          tags.add(tag);
          break;
        }
      }
    }

    return Array.from(tags);
  }
}
