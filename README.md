# 🌐 Dimensionamento de Rede - Calculadora

Uma ferramenta completa para dimensionamento e planejamento de infraestrutura de rede, desenvolvida para auxiliar profissionais de TI no cálculo de largura de banda, endereçamento IP e equipamentos necessários.

## 📋 Funcionalidades

### 1. 📊 Calculadora de Largura de Banda
- Cálculo baseado no número de usuários
- Diferentes perfis de uso (Leve, Médio, Pesado, Empresarial)
- Fator de pico configurável
- Recomendações de links de internet
- Projeções para crescimento futuro

### 2. 🔢 Calculadora de Endereçamento IP
- Cálculo de sub-redes (VLSM)
- Definição automática de ranges de IP
- Cálculo de broadcast e gateway
- Otimização do uso de endereços

### 3. 🖥️ Dimensionamento de Equipamentos
- Cálculo de Access Points necessários
- Dimensionamento de switches
- Estimativa de cabos de rede
- Recomendações por tipo de ambiente

### 4. 📚 Guia de Dimensionamento
- Checklist completo
- Melhores práticas
- Dicas de implementação

## 🚀 Como Usar

### Pré-requisitos
- Navegador web moderno
- Nenhuma instalação necessária

### Executando a Aplicação
1. Abra o arquivo `index.html` em seu navegador
2. Navegue pelas abas para acessar diferentes calculadoras
3. Preencha os campos necessários
4. Clique em "Calcular" para obter os resultados

## 📊 Guia de Uso das Calculadoras

### Calculadora de Largura de Banda

**Campos obrigatórios:**
- **Número de Usuários**: Quantidade total de usuários simultâneos
- **Tipo de Uso**: Selecione o perfil que melhor representa o uso
- **Fator de Pico**: Percentual de usuários simultâneos (padrão: 80%)

**Perfis de Uso:**
- **Leve**: Email, navegação básica (0.5 Mbps/usuário)
- **Médio**: Streaming, downloads (2 Mbps/usuário)
- **Pesado**: Videoconferência, cloud (5 Mbps/usuário)
- **Empresarial**: Servidores, backup (10 Mbps/usuário)

**Exemplo:**
```
Usuários: 50
Tipo: Médio
Fator de Pico: 80%
Resultado: ~120 Mbps recomendado
```

### Calculadora de Endereçamento IP

**Campos obrigatórios:**
- **Rede Base**: IP da rede no formato CIDR (ex: 192.168.1.0/24)
- **Número de Sub-redes**: Quantas sub-redes criar
- **Hosts por Sub-rede**: Quantidade de dispositivos por sub-rede

**Exemplo:**
```
Rede Base: 192.168.1.0/24
Sub-redes: 4
Hosts por Sub-rede: 30
Resultado: 4 sub-redes /26 com 62 hosts cada
```

### Calculadora de Equipamentos

**Campos obrigatórios:**
- **Área a Cobrir**: Tamanho em metros quadrados
- **Número de Dispositivos**: Total de dispositivos a conectar
- **Tipo de Rede**: Ambiente de instalação

**Tipos de Ambiente:**
- **Escritório**: Cobertura densa, muitos dispositivos
- **Galpão/Armazém**: Área ampla, cobertura esparsa
- **Varejo**: Cobertura média, foco em clientes
- **Educacional**: Alta densidade de usuários

## 🔧 Especificações Técnicas

### Cálculos de Largura de Banda
- Margem de segurança: 20%
- Projeção de crescimento: 50%
- Baseado em padrões da indústria

### Cálculos de IP
- Suporte a VLSM (Variable Length Subnet Mask)
- Otimização automática de sub-redes
- Validação de endereços IPv4

### Dimensionamento de Equipamentos
- Cobertura por AP: 80-200m² (dependendo do ambiente)
- Densidade de dispositivos: 30 por AP
- Switches: 24-48 portas por unidade

## 📁 Estrutura do Projeto

```
dimensao/
├── index.html          # Interface principal
├── styles.css          # Estilos e layout
├── script.js           # Lógica de cálculos
└── README.md           # Documentação
```

## 🎯 Casos de Uso

### Pequeno Escritório (20 usuários)
```
Largura de Banda: 50 Mbps
Rede: 192.168.1.0/27 (30 hosts)
Equipamentos: 1 AP, 1 Switch 24p, 1 Roteador
```

### Empresa Média (100 usuários)
```
Largura de Banda: 300 Mbps
Rede: 192.168.0.0/23 com 4 sub-redes
Equipamentos: 4 APs, 2 Switches 48p, 1 Roteador
```

### Grande Corporação (500 usuários)
```
Largura de Banda: 1 Gbps
Rede: 10.0.0.0/22 com múltiplas VLANs
Equipamentos: 20+ APs, 10+ Switches, Core Router
```

## ⚠️ Considerações Importantes

### Largura de Banda
- Os cálculos são estimativas baseadas em uso típico
- Considere aplicações específicas que podem demandar mais banda
- Monitore o uso real após implementação

### Endereçamento IP
- Reserve endereços para crescimento futuro
- Considere segmentação por departamento/função
- Documente o plano de endereçamento

### Equipamentos
- Considere redundância para links críticos
- Verifique compatibilidade entre equipamentos
- Planeje a infraestrutura elétrica (UPS, PoE)

## 🔄 Atualizações e Melhorias

### Versão Atual: 1.0
- Calculadoras básicas implementadas
- Interface responsiva
- Validações de entrada

### Próximas Versões
- Exportação de relatórios em PDF
- Calculadora de QoS
- Integração com fabricantes
- Banco de dados de equipamentos

## 📞 Suporte

Para dúvidas ou sugestões sobre o dimensionamento de rede:
- Consulte a aba "Guia" na aplicação
- Revise os exemplos nesta documentação
- Considere consultar um especialista em redes para projetos complexos

## 📄 Licença

Este projeto é fornecido como ferramenta educacional e de apoio. Use por sua própria conta e risco. Sempre valide os cálculos com especialistas antes de implementar em ambiente de produção.

---

**Desenvolvido para auxiliar profissionais de TI no dimensionamento eficiente de redes corporativas.**