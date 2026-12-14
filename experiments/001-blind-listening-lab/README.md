# Experiment 001 — Blind Listening Lab

Status: **PLANNED — documentation only**.

[English](#english) | [Português](#português)

## English

### Objective

Build a small, independent local browser laboratory to compare two versions of the same audio excerpt without revealing their identities. Collect human preferences, including no preference, and preserve enough metadata to reproduce the experiment.

This is a preference test, not an ABX discrimination test, a mastering engine or proof of universal audio quality.

### Proposed implementation

Vanilla HTML/CSS/JavaScript ES modules and Web Audio API; a local static server; optional local FFmpeg measurements; Node.js test runner for pure logic. Select versions and confirm local browser compatibility before implementation. No remote assets, network APIs, cloud services, AI inference, commercial source code or new mastering.

Read the [experimental protocol and acceptance criteria](protocol.md).

### Proposed increments

| ID | Deliverable | Status |
| --- | --- | --- |
| 01 | Load and play a single synthetic WAV | Planned |
| 02 | Static playback gain and safe output | Planned |
| 03 | Synchronized A/B playback with short switching ramps | Planned |
| 04 | Blind identity assignment and trial lifecycle | Planned |
| 05 | Preference, notes and immutable finalized vote | Planned |
| 06 | Local result export, tests and reproducibility guide | Planned |

Each increment requires scope approval, meaningful tests or manual checks, and recorded evidence. No implementation is included in this foundation.

## Português

### Objetivo

Construir um pequeno laboratório local, independente, para comparar duas versões do mesmo trecho de áudio sem revelar sua identidade. Registrar preferências humanas, inclusive ausência de preferência, e metadados suficientes para reproduzir o experimento.

É um teste de preferência, não um teste ABX de discriminação, um motor de masterização ou prova de qualidade universal.

### Implementação proposta

HTML/CSS/JavaScript puro com módulos ES e Web Audio API; servidor estático local; FFmpeg local opcional para medições; runner de testes do Node.js para lógica pura. Confirmar versões e compatibilidade do navegador antes da implementação. Sem ativos remotos, APIs de rede, cloud, inferência por IA, código comercial ou novas masterizações.

Consulte o [protocolo experimental e critérios de aceite](protocol.md).

### Incrementos propostos

| ID | Entrega | Estado |
| --- | --- | --- |
| 01 | Carregar e reproduzir um WAV sintético | Planejado |
| 02 | Ganho estático e saída segura | Planejado |
| 03 | Reprodução A/B sincronizada e transições curtas de ganho | Planejado |
| 04 | Identidades cegas e ciclo de vida da rodada | Planejado |
| 05 | Preferência, observações e voto finalizado imutável | Planejado |
| 06 | Exportação local, testes e guia de reprodução | Planejado |

Cada incremento exige aprovação de escopo, testes ou verificações manuais significativas e evidências registradas. Esta fundação não contém implementação.

## Data and safety / Dados e segurança

Public development uses synthetic signals only, preferably generated at runtime. The owner may later select her own authorized recordings through a local file picker for private listening, outside the repository, only after implementation and acceptance. Agents must not read the private commercial workspace or proprietary recordings. Do not publish private results, paths, audio identities or unreleased assets. Original files must not be written or modified.

O desenvolvimento público utiliza somente sinais sintéticos, preferencialmente gerados em execução. Após implementação e aceite, a proprietária poderá selecionar suas próprias gravações autorizadas em um seletor local para escuta privada, fora do repositório. Agentes não devem acessar a área comercial privada nem gravações proprietárias. Não publicar resultados privados, caminhos, identidades de áudio ou ativos inéditos. Não escrever nem modificar os arquivos originais.

See [security](../../SECURITY.md) and [learning evidence](../../docs/learning-evidence-template.md).
