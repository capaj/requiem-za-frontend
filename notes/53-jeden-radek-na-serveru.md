14:02. „A jak poznáte, jestli ten label funguje? U lidí jste to měřili. Příště Tomáš pošle pro návod svýho agenta. Ten se přes MCP zeptá rovnou našeho serveru a pozvánku vůbec neotevře. Podle webový analytiky byl v Brně klidnej večer.“ Nech chvíli svítit nulu.

„Měřit se to dá až na serveru. PostHog na to má SDK a je to jeden řádek. Ten řádek ale změní, co agent uvidí v tools/list. Každýmu nástroji přibude povinnej argument context. Agent do něj musí napsat, proč volá. A přibude nástroj send_feedback.“

Volání instrument(server, posthog, { collectFeedback: true }) z @posthog/mcp 1.8.2. Popis argumentu context na plátně je výchozí text SDK. https://posthog.com/docs/mcp-analytics
