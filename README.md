# Planner — 2027

Planner pessoal em português, criado com HTML, CSS e JavaScript puro. Reúne agenda semanal em blocos de horário, calendário anual, metas, acompanhamento de hábitos e espaço de diário. Na seção **Cores do planner**, cada pessoa pode escolher entre oito paletas, da Midnight Blue às opções costeira, verde, rosada, terrosa, ensolarada, cítrica e violeta; a escolha é salva neste dispositivo.

## Rodar localmente

Não há build nem dependências.

```bash
python3 -m http.server 8080
# abra http://localhost:8080
```

## O que dá para fazer

- Visão geral anual com indicadores, plano do dia, hidratação rápida, gráficos mensais, metas por área e mapa de atividade do ano.
- Navegar entre semanas e meses de 2027 (agenda semanal em uma aba própria).
- Criar metas, acompanhar o progresso e comparar resultados em gráficos interativos.
- Criar hábitos, marcar os dias em que foram feitos e registrar copos de água.
- Usar ciclos Pomodoro de foco e pausas para estudo.
- Montar um Vision Board com frases e imagens próprias.
- Registrar prioridades e anotações diárias.
- Personalizar as cores e ocultar/mostrar abas do menu conforme sua rotina.
- Guardar os dados automaticamente no navegador (`localStorage`) e, depois de configurar o Supabase, entrar com conta real e sincronizar seus dados entre dispositivos.
- Baixar um backup JSON ou imprimir a página atual.

Sem configurar o Supabase, os dados ficam neste dispositivo e neste navegador; use **Exportar meu planner** para salvar uma cópia. Para ativar login e sincronização reais, siga `SUPABASE_SETUP.md`.
