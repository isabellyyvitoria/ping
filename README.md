# 📡 Ping

Simulador interativo de diagnóstico de redes de computadores.

O ping é um projeto desenvolvido para simular situações comuns de falhas de conexão e orientar o processo de investigação de problemas em redes.

Por meio de sintomas, perguntas guiadas e etapas de diagnóstico, a aplicação conduz o usuário por um raciocínio técnico que considera diferentes componentes da comunicação, como dispositivo, Wi-Fi, rede local, endereçamento IP, DHCP, DNS, roteador e provedor de internet.

A proposta é transformar conceitos de redes de computadores em uma experiência interativa de aprendizagem, aproximando o conhecimento técnico de situações encontradas no cotidiano de suporte e infraestrutura.

**Testar o projeto:** https://isabellyyvitoria.github.io/ping/

---

## 01. Visão geral

| Informações | Detalhes |
| --- | --- |
| Projeto | ping |
| Categoria | Simulador interativo |
| Segmento | Redes de Computadores |
| Finalidade | Aprendizagem e diagnóstico de conectividade |
| Formato | Aplicação web |
| Desenvolvedora | Isabelly Santos |
| Status | Projeto publicado no GitHub |

## 02. Problema identificado

Quando uma conexão com a internet apresenta falhas, nem sempre é evidente onde está a origem do problema.

Uma conexão indisponível pode estar relacionada ao próprio dispositivo, à conexão Wi-Fi, à rede local, à configuração de IP, ao serviço DNS, ao roteador ou até ao provedor de internet.

Sem uma sequência organizada de investigação, é comum realizar verificações sem identificar corretamente a origem da falha.

O projeto foi desenvolvido para trabalhar justamente essa dificuldade: compreender os sintomas, investigar as possíveis causas e escolher os testes adequados antes de chegar a uma conclusão.

## 03. Objetivo do projeto

Desenvolver um simulador que apresente situações de falhas de conectividade e conduza o usuário por um processo estruturado de diagnóstico.

O projeto busca:

* Desenvolver o raciocínio lógico aplicado ao diagnóstico de redes.
* Demonstrar a relação entre diferentes componentes da infraestrutura.
* Apresentar comandos utilizados em verificações de conectividade.
* Diferenciar problemas locais de possíveis falhas externas.
* Facilitar a compreensão de procedimentos básicos de suporte técnico.

## 04. Como funciona

A aplicação organiza o diagnóstico em etapas interativas.

### 1. Seleção do sintoma

O usuário escolhe uma situação relacionada à conexão, como:

* Nenhum dispositivo consegue acessar a internet.
* Apenas um dispositivo está sem conexão.
* Um site específico não abre.
* A conexão está apresentando lentidão.

### 2. Perguntas guiadas

A aplicação apresenta perguntas relacionadas ao sintoma selecionado, utilizando as respostas para orientar a investigação.

### 3. Identificação da possível origem

Um mapa da conexão apresenta a camada em que o problema pode estar localizado, ajudando a visualizar os componentes envolvidos.

### 4. Diagnóstico provável

Ao final do fluxo, o usuário recebe uma indicação da possível causa, acompanhada de orientações sobre o que verificar.

### 5. Comandos de teste

A aplicação apresenta comandos que podem auxiliar na confirmação do diagnóstico, além de indicar quando pode ser necessário solicitar suporte técnico.

## 05. Componentes e conceitos de redes abordados

O simulador trabalha conceitos fundamentais de infraestrutura e conectividade:

| Componente | Conceito abordado |
| --- | --- |
| Dispositivo | Verificação individual do equipamento |
| Wi-Fi | Conectividade sem fio |
| Rede local | Comunicação entre dispositivos |
| Endereçamento IP | Identificação dos dispositivos na rede |
| DHCP | Distribuição automática de endereços IP |
| DNS | Resolução de nomes de domínio |
| Roteador | Comunicação entre redes |
| Provedor | Conectividade com a internet |

## 06. Comandos utilizados no diagnóstico

O projeto apresenta comandos que auxiliam na investigação de problemas de conectividade.

| Comando | Finalidade |
| --- | --- |
| `ping` | Verificar a comunicação com um destino |
| `ipconfig` | Consultar configurações de rede no Windows |
| `nslookup` | Consultar informações de resolução DNS |
| `tracert` | Analisar o caminho percorrido até um destino |

Esses comandos ajudam a relacionar os conceitos estudados com procedimentos utilizados em atividades de suporte e administração de redes.

## 07. Desenvolvimento e implementação

O projeto foi desenvolvido como uma aplicação web interativa, utilizando tecnologias de desenvolvimento front-end.

A implementação envolve a organização das situações de diagnóstico, a estruturação das perguntas e a apresentação dos resultados de acordo com as respostas selecionadas pelo usuário.

Entre as etapas de desenvolvimento estão:

* Planejamento dos cenários de falha.
* Organização da sequência lógica de perguntas.
* Estruturação das possibilidades de diagnóstico.
* Desenvolvimento da interface da aplicação.
* Implementação das interações e dos fluxos de navegação.
* Apresentação dos resultados e orientações de teste.

Um dos principais pontos do projeto é transformar um processo técnico de investigação em uma sequência compreensível, mantendo a relação entre sintomas, possíveis causas e verificações.

## 08. Tecnologias utilizadas

| Tecnologia | Aplicação |
| --- | --- |
| HTML5 | Estrutura da aplicação |
| CSS3 | Estilização e apresentação visual |
| JavaScript | Lógica e interatividade |
| Git | Controle de versão |
| GitHub | Organização do código |

## 09. Aprendizados e conhecimentos aplicados

O desenvolvimento do ping permitiu trabalhar conhecimentos relacionados a:

### Redes de computadores

* Diagnóstico de problemas de conectividade.
* Funcionamento de redes locais.
* Endereçamento IP.
* DHCP e DNS.
* Comunicação entre dispositivos.

### Programação

* Estruturação de aplicações web.
* Organização de lógica condicional.
* Manipulação de interações com JavaScript.
* Construção de fluxos guiados.
* Organização de interfaces utilizando HTML e CSS.

### Suporte técnico

* Investigação de sintomas.
* Identificação de possíveis causas.
* Seleção de procedimentos de verificação.
* Organização de etapas de diagnóstico.

## 10. Limitações do projeto

O ping é um simulador educacional. Os diagnósticos apresentados representam possibilidades baseadas nas respostas fornecidas pelo usuário.

A aplicação não realiza, por si só, uma análise direta da infraestrutura ou dos dispositivos do usuário.

Os comandos apresentados servem como referência para verificações complementares, permitindo relacionar o diagnóstico simulado com situações práticas.

## 11. Sobre a desenvolvedora

**Isabelly Santos**

Técnica em Redes de Computadores, com interesse em infraestrutura, desenvolvimento de sistemas, Cloud Computing e Segurança da Informação.

O projeto foi desenvolvido como uma iniciativa prática para aplicar conhecimentos de redes de computadores e programação, explorando maneiras de tornar o diagnóstico técnico mais organizado e acessível.

## 12. Acesse o projeto

* Testar o projeto: https://isabellyyvitoria.github.io/ping/
* Repositório: https://github.com/isabellyyvitoria/ping

---

Projeto independente desenvolvido por Isabelly Santos.

<div align="center">

<a href="https://www.linkedin.com/in/isabellysvantos/" title="LinkedIn"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linkedin/linkedin-original.svg" alt="LinkedIn" width="22" height="22"/></a>&nbsp;&nbsp;<a href="https://github.com/isabellyyvitoria" title="GitHub"><img src="https://cdn.simpleicons.org/github/8b949e" alt="GitHub" width="22" height="22"/></a>

</div>
