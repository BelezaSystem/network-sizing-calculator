// Funções para gerenciar as abas
function showTab(tabName) {
    // Esconder todas as abas
    const tabs = document.querySelectorAll('.tab-content');
    tabs.forEach(tab => tab.classList.remove('active'));
    
    // Remover classe active de todos os botões
    const buttons = document.querySelectorAll('.tab-button');
    buttons.forEach(button => button.classList.remove('active'));
    
    // Mostrar a aba selecionada
    document.getElementById(tabName).classList.add('active');
    
    // Adicionar classe active ao botão clicado
    event.target.classList.add('active');
}

// Calculadora de Largura de Banda
function calculateBandwidth() {
    const users = parseInt(document.getElementById('users').value);
    const usageType = document.getElementById('usage-type').value;
    const peakFactor = parseInt(document.getElementById('peak-factor').value) / 100;
    
    if (!users || users <= 0) {
        alert('Por favor, insira um número válido de usuários.');
        return;
    }
    
    // Definir largura de banda por usuário baseada no tipo de uso (em Mbps)
    const bandwidthPerUser = {
        'light': 0.5,    // Email, navegação básica
        'medium': 2,     // Streaming, downloads
        'heavy': 5,      // Videoconferência, cloud
        'enterprise': 10 // Servidores, backup
    };
    
    const basePerUser = bandwidthPerUser[usageType];
    const totalBandwidth = users * basePerUser * peakFactor;
    
    // Adicionar margem de segurança de 20%
    const recommendedBandwidth = totalBandwidth * 1.2;
    
    // Calcular diferentes cenários
    const scenarios = {
        'Mínimo': totalBandwidth,
        'Recomendado': recommendedBandwidth,
        'Futuro (50% crescimento)': recommendedBandwidth * 1.5
    };
    
    displayBandwidthResult(scenarios, usageType, users);
}

function displayBandwidthResult(scenarios, usageType, users) {
    const resultDiv = document.getElementById('bandwidth-result');
    
    let html = '<h3>📊 Resultados do Dimensionamento</h3>';
    
    Object.entries(scenarios).forEach(([scenario, bandwidth]) => {
        html += `
            <div class="result-item">
                <strong>${scenario}:</strong> ${bandwidth.toFixed(1)} Mbps
                ${bandwidth >= 1000 ? `(${(bandwidth/1000).toFixed(2)} Gbps)` : ''}
            </div>
        `;
    });
    
    html += `
        <div class="result-item">
            <strong>Configuração:</strong> ${users} usuários - Uso ${getUsageDescription(usageType)}
        </div>
        <div class="result-item">
            <strong>Recomendação de Link:</strong> ${getLinkRecommendation(scenarios['Recomendado'])}
        </div>
    `;
    
    resultDiv.innerHTML = html;
    resultDiv.classList.add('show');
}

function getUsageDescription(type) {
    const descriptions = {
        'light': 'Leve',
        'medium': 'Médio', 
        'heavy': 'Pesado',
        'enterprise': 'Empresarial'
    };
    return descriptions[type];
}

function getLinkRecommendation(bandwidth) {
    if (bandwidth <= 10) return 'Link de 10 Mbps';
    if (bandwidth <= 50) return 'Link de 50 Mbps';
    if (bandwidth <= 100) return 'Link de 100 Mbps';
    if (bandwidth <= 300) return 'Link de 300 Mbps';
    if (bandwidth <= 500) return 'Link de 500 Mbps';
    if (bandwidth <= 1000) return 'Link de 1 Gbps';
    return 'Link de 10 Gbps ou superior';
}

// Calculadora de Sub-redes
function calculateSubnets() {
    const networkInput = document.getElementById('network-ip').value;
    const subnets = parseInt(document.getElementById('subnets').value);
    const hostsPerSubnet = parseInt(document.getElementById('hosts-per-subnet').value);
    
    if (!networkInput || !subnets || !hostsPerSubnet) {
        alert('Por favor, preencha todos os campos.');
        return;
    }
    
    try {
        const [networkIP, cidr] = networkInput.split('/');
        const cidrNum = parseInt(cidr);
        
        if (!isValidIP(networkIP) || cidrNum < 8 || cidrNum > 30) {
            throw new Error('Formato inválido');
        }
        
        const subnetResults = calculateVLSM(networkIP, cidrNum, subnets, hostsPerSubnet);
        displaySubnetResult(subnetResults);
        
    } catch (error) {
        alert('Formato inválido. Use o formato: 192.168.1.0/24');
    }
}

function isValidIP(ip) {
    const parts = ip.split('.');
    return parts.length === 4 && parts.every(part => {
        const num = parseInt(part);
        return num >= 0 && num <= 255;
    });
}

function calculateVLSM(networkIP, cidr, subnets, hostsPerSubnet) {
    // Calcular quantos bits são necessários para as sub-redes
    const subnetBits = Math.ceil(Math.log2(subnets));
    const hostBits = Math.ceil(Math.log2(hostsPerSubnet + 2)); // +2 para rede e broadcast
    
    const newCidr = cidr + subnetBits;
    const actualHostsPerSubnet = Math.pow(2, 32 - newCidr) - 2;
    
    if (newCidr > 30) {
        throw new Error('Muitas sub-redes ou hosts por sub-rede');
    }
    
    const results = [];
    const baseIP = ipToNumber(networkIP);
    const subnetSize = Math.pow(2, 32 - newCidr);
    
    for (let i = 0; i < subnets; i++) {
        const subnetIP = baseIP + (i * subnetSize);
        const broadcastIP = subnetIP + subnetSize - 1;
        const firstHost = subnetIP + 1;
        const lastHost = broadcastIP - 1;
        
        results.push({
            subnet: i + 1,
            network: numberToIP(subnetIP) + '/' + newCidr,
            firstHost: numberToIP(firstHost),
            lastHost: numberToIP(lastHost),
            broadcast: numberToIP(broadcastIP),
            hosts: actualHostsPerSubnet
        });
    }
    
    return results;
}

function ipToNumber(ip) {
    return ip.split('.').reduce((acc, octet) => (acc << 8) + parseInt(octet), 0) >>> 0;
}

function numberToIP(num) {
    return [(num >>> 24) & 255, (num >>> 16) & 255, (num >>> 8) & 255, num & 255].join('.');
}

function displaySubnetResult(results) {
    const resultDiv = document.getElementById('ip-result');
    
    let html = '<h3>🔢 Sub-redes Calculadas</h3>';
    
    results.forEach(subnet => {
        html += `
            <div class="result-item">
                <strong>Sub-rede ${subnet.subnet}:</strong><br>
                Rede: ${subnet.network}<br>
                Primeiro Host: ${subnet.firstHost}<br>
                Último Host: ${subnet.lastHost}<br>
                Broadcast: ${subnet.broadcast}<br>
                Hosts Disponíveis: ${subnet.hosts}
            </div>
        `;
    });
    
    resultDiv.innerHTML = html;
    resultDiv.classList.add('show');
}

// Calculadora de Equipamentos
function calculateEquipment() {
    const areaSize = parseInt(document.getElementById('area-size').value);
    const deviceCount = parseInt(document.getElementById('device-count').value);
    const networkType = document.getElementById('network-type').value;
    
    if (!areaSize || !deviceCount) {
        alert('Por favor, preencha todos os campos.');
        return;
    }
    
    const equipment = calculateNetworkEquipment(areaSize, deviceCount, networkType);
    displayEquipmentResult(equipment, areaSize, deviceCount, networkType);
}

function calculateNetworkEquipment(area, devices, type) {
    // Configurações por tipo de ambiente
    const configs = {
        'office': { apCoverage: 100, portsPerSwitch: 24, apRange: 15 },
        'warehouse': { apCoverage: 200, portsPerSwitch: 48, apRange: 25 },
        'retail': { apCoverage: 80, portsPerSwitch: 24, apRange: 12 },
        'education': { apCoverage: 120, portsPerSwitch: 48, apRange: 18 }
    };
    
    const config = configs[type];
    
    // Calcular Access Points
    const apsForArea = Math.ceil(area / config.apCoverage);
    const apsForDevices = Math.ceil(devices / 30); // 30 dispositivos por AP
    const totalAPs = Math.max(apsForArea, apsForDevices);
    
    // Calcular Switches
    const portsNeeded = devices + totalAPs + 2; // +2 para uplinks
    const switches = Math.ceil(portsNeeded / config.portsPerSwitch);
    
    // Calcular Cabos
    const cableLength = Math.ceil(area * 0.3); // 30cm de cabo por m²
    
    // Roteador
    const routers = switches > 1 ? 1 : 1; // Sempre pelo menos 1 roteador
    
    return {
        accessPoints: totalAPs,
        switches: switches,
        routers: routers,
        cableLength: cableLength,
        portsUsed: portsNeeded,
        portsTotal: switches * config.portsPerSwitch
    };
}

function displayEquipmentResult(equipment, area, devices, type) {
    const resultDiv = document.getElementById('equipment-result');
    
    const typeNames = {
        'office': 'Escritório',
        'warehouse': 'Galpão/Armazém',
        'retail': 'Varejo',
        'education': 'Educacional'
    };
    
    let html = '<h3>🖥️ Equipamentos Necessários</h3>';
    
    html += `
        <div class="result-item">
            <strong>Configuração:</strong> ${area}m² - ${devices} dispositivos - ${typeNames[type]}
        </div>
        <div class="result-item">
            <strong>Access Points:</strong> ${equipment.accessPoints} unidades
        </div>
        <div class="result-item">
            <strong>Switches:</strong> ${equipment.switches} unidades (${equipment.portsUsed}/${equipment.portsTotal} portas)
        </div>
        <div class="result-item">
            <strong>Roteadores:</strong> ${equipment.routers} unidade(s)
        </div>
        <div class="result-item">
            <strong>Cabo de Rede:</strong> ~${equipment.cableLength}m (Cat6 recomendado)
        </div>
    `;
    
    // Adicionar recomendações extras
    html += `
        <div class="result-item">
            <strong>Recomendações Extras:</strong><br>
            • Patch Panel: ${Math.ceil(equipment.portsUsed / 24)} unidades<br>
            • Rack: ${equipment.switches > 2 ? '1 rack 19"' : 'Rack de parede'}<br>
            • UPS: ${Math.ceil(equipment.switches / 2)} unidades<br>
            • Patch Cords: ${equipment.portsUsed + 10} unidades
        </div>
    `;
    
    resultDiv.innerHTML = html;
    resultDiv.classList.add('show');
}

// Inicialização
document.addEventListener('DOMContentLoaded', function() {
    // Configurar eventos dos inputs para Enter
    const inputs = document.querySelectorAll('input');
    inputs.forEach(input => {
        input.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                const tabActive = document.querySelector('.tab-content.active');
                const button = tabActive.querySelector('.calc-button');
                if (button) button.click();
            }
        });
    });
    
    // Adicionar validação em tempo real
    const numberInputs = document.querySelectorAll('input[type="number"]');
    numberInputs.forEach(input => {
        input.addEventListener('input', function() {
            if (this.value < 0) this.value = 0;
        });
    });
});

// Função para limpar resultados ao trocar de aba
function clearResults() {
    const results = document.querySelectorAll('.result');
    results.forEach(result => {
        result.classList.remove('show');
    });
}

// Adicionar evento para limpar resultados ao trocar abas
document.querySelectorAll('.tab-button').forEach(button => {
    button.addEventListener('click', clearResults);
});