10:42. „A jak poznáte, jestli ten label funguje? U lidí jsme to měřili webovou analytikou. 
„MCP se měří na serveru. PostHog na to má SDK a třeba v typescriptu je to jeden řádek. Ten řádek ale změní, co agent uvidí v tools/list. Každýmu nástroji přibude povinnej argument context. Agent do něj musí napsat, proč volá. A přibude nástroj send_feedback. Na tohle bacha pokud to přidáváte do již  publikovaného MCP serveru protože to musíte znova publishnout.“


Volání instrument(server, posthog, { collectFeedback: true }) z @posthog/mcp 1.8.2. Popis argumentu context na plátně je výchozí text SDK. https://posthog.com/docs/mcp-analytics
