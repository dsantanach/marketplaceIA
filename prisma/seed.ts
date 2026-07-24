import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()

async function main() {
  const catAssistentVirtual = await prisma.categoria.upsert({
    where: { nom: "Assistent Virtual" },
    update: {},
    create: { nom: "Assistent Virtual", descripcio: "Assistents virtuals i chatbots basats en IA" },
  })
  const catIAGenerativa = await prisma.categoria.upsert({
    where: { nom: "IA Generativa" },
    update: {},
    create: { nom: "IA Generativa", descripcio: "Models i serveis d'IA generativa" },
  })
  const catCercaIntel = await prisma.categoria.upsert({
    where: { nom: "Cerca Intel·ligent" },
    update: {},
    create: { nom: "Cerca Intel·ligent", descripcio: "Cerca i indexació intel·ligent de dades" },
  })
  const catAutomatitzacio = await prisma.categoria.upsert({
    where: { nom: "Automatització" },
    update: {},
    create: { nom: "Automatització", descripcio: "Automatització de processos i fluxos de treball" },
  })
  const catAnalitica = await prisma.categoria.upsert({
    where: { nom: "Analítica" },
    update: {},
    create: { nom: "Analítica", descripcio: "Analítica de dades i business intelligence" },
  })
  const catDades = await prisma.categoria.upsert({
    where: { nom: "Dades i IA" },
    update: {},
    create: { nom: "Dades i IA", descripcio: "Plataformes de dades i machine learning" },
  })
  const catComputacio = await prisma.categoria.upsert({
    where: { nom: "Computació Serverless" },
    update: {},
    create: { nom: "Computació Serverless", descripcio: "Funcions i processament serverless" },
  })
  const catDesenvolupament = await prisma.categoria.upsert({
    where: { nom: "Desenvolupament IA" },
    update: {},
    create: { nom: "Desenvolupament IA", descripcio: "Eines i plataformes per al desenvolupament d'IA" },
  })

  const cuAtencio = await prisma.casUs.upsert({
    where: { id: "atencio-ciutadana" },
    update: {},
    create: { id: "atencio-ciutadana", nom: "Atenció ciutadana", descripcio: "Resposta automatitzada a consultes ciutadanes" },
  })
  const cuDocumentacio = await prisma.casUs.upsert({
    where: { id: "gestio-documental" },
    update: {},
    create: { id: "gestio-documental", nom: "Gestió documental", descripcio: "Processament i classificació de documents" },
  })
  const cuAnalisi = await prisma.casUs.upsert({
    where: { id: "analisi-dades" },
    update: {},
    create: { id: "analisi-dades", nom: "Anàlisi de dades", descripcio: "Anàlisi i visualització de dades corporatives" },
  })
  const cuAutomProc = await prisma.casUs.upsert({
    where: { id: "automatitzacio-processos" },
    update: {},
    create: { id: "automatitzacio-processos", nom: "Automatització de processos", descripcio: "Automatització de fluxos de treball i processos" },
  })
  const cuCercaintel = await prisma.casUs.upsert({
    where: { id: "cerca-intel-ligent" },
    update: {},
    create: { id: "cerca-intel-ligent", nom: "Cerca intel·ligent", descripcio: "Cerca semàntica i indexació de continguts" },
  })
  const cuGenContingut = await prisma.casUs.upsert({
    where: { id: "generacio-contingut" },
    update: {},
    create: { id: "generacio-contingut", nom: "Generació de contingut", descripcio: "Creació automàtica de textos i documents" },
  })

  const components = [
    {
      nom: "Microsoft Copilot",
      descripcio: "Assistent d'IA integrat a Microsoft 365 que ajuda a crear documents, analitzar dades i automatitzar tasques.",
      responsable: "CTTI",
      organitzacio: "Microsoft",
      nivellMaduresa: "Producció",
      nivellENS: "Alt",
      cost: "Llicència",
      documentacioUrl: "https://learn.microsoft.com/copilot",
      accesUrl: "https://copilot.microsoft.com",
      tags: "assistent,m365,productivitat",
      categoriaNom: catAssistentVirtual.nom,
      casosUsNoms: [cuAtencio.nom, cuGenContingut.nom],
    },
    {
      nom: "Azure OpenAI",
      descripcio: "Servei d'IA generativa que proporciona accés als models GPT-4o i DALL-E per crear solucions de llenguatge natural.",
      responsable: "CTTI",
      organitzacio: "Microsoft",
      nivellMaduresa: "Producció",
      nivellENS: "Alt",
      cost: "Ús",
      documentacioUrl: "https://learn.microsoft.com/azure/ai-services/openai",
      accesUrl: "https://oai.azure.com",
      tags: "gpt,model,llm,generativa",
      categoriaNom: catIAGenerativa.nom,
      casosUsNoms: [cuAtencio.nom, cuGenContingut.nom],
    },
    {
      nom: "Azure AI Search",
      descripcio: "Motor de cerca intel·ligent que indexa dades estructurades i no estructurades amb capacitats de cerca semàntica.",
      responsable: "CTTI",
      organitzacio: "Microsoft",
      nivellMaduresa: "Producció",
      nivellENS: "Alt",
      cost: "Ús",
      documentacioUrl: "https://learn.microsoft.com/azure/search",
      accesUrl: "https://portal.azure.com",
      tags: "cerca,indexacio,search,vector",
      categoriaNom: catCercaIntel.nom,
      casosUsNoms: [cuCercaintel.nom, cuDocumentacio.nom],
    },
    {
      nom: "Power Platform",
      descripcio: "Plataforma low-code per crear aplicacions, automatitzar processos i analitzar dades.",
      responsable: "CTTI",
      organitzacio: "Microsoft",
      nivellMaduresa: "Producció",
      nivellENS: "Mitjà",
      cost: "Llicència",
      documentacioUrl: "https://learn.microsoft.com/power-platform",
      accesUrl: "https://make.powerapps.com",
      tags: "low-code,apps,plataforma",
      categoriaNom: catAutomatitzacio.nom,
      casosUsNoms: [cuAutomProc.nom],
    },
    {
      nom: "Power Automate",
      descripcio: "Eina d'automatització de fluxos de treball que connecta aplicacions i serveis sense necessitat de codi.",
      responsable: "CTTI",
      organitzacio: "Microsoft",
      nivellMaduresa: "Producció",
      nivellENS: "Mitjà",
      cost: "Llicència",
      documentacioUrl: "https://learn.microsoft.com/power-automate",
      accesUrl: "https://make.powerautomate.com",
      tags: "automatitzacio,fluxos,integracio",
      categoriaNom: catAutomatitzacio.nom,
      casosUsNoms: [cuAutomProc.nom],
    },
    {
      nom: "Power BI",
      descripcio: "Plataforma d'analítica de dades i business intelligence amb capacitats de visualització i IA.",
      responsable: "CTTI",
      organitzacio: "Microsoft",
      nivellMaduresa: "Producció",
      nivellENS: "Mitjà",
      cost: "Llicència",
      documentacioUrl: "https://learn.microsoft.com/power-bi",
      accesUrl: "https://app.powerbi.com",
      tags: "bi,analitica,visualitzacio,dades",
      categoriaNom: catAnalitica.nom,
      casosUsNoms: [cuAnalisi.nom],
    },
    {
      nom: "Databricks",
      descripcio: "Plataforma unificada de dades i IA per a enginyeria de dades, machine learning i analítica.",
      responsable: "CTTI",
      organitzacio: "Databricks",
      nivellMaduresa: "Producció",
      nivellENS: "Alt",
      cost: "Ús",
      documentacioUrl: "https://learn.microsoft.com/azure/databricks",
      accesUrl: "https://databricks.com",
      tags: "dades,machinelearning,spark,analitica",
      categoriaNom: catDades.nom,
      casosUsNoms: [cuAnalisi.nom],
    },
    {
      nom: "Azure Functions",
      descripcio: "Plataforma serverless per executar codi sota demanda sense gestionar infraestructura.",
      responsable: "CTTI",
      organitzacio: "Microsoft",
      nivellMaduresa: "Producció",
      nivellENS: "Alt",
      cost: "Ús",
      documentacioUrl: "https://learn.microsoft.com/azure/azure-functions",
      accesUrl: "https://portal.azure.com",
      tags: "serverless,funcions,processament",
      categoriaNom: catComputacio.nom,
      casosUsNoms: [cuAutomProc.nom],
    },
    {
      nom: "Azure AI Foundry",
      descripcio: "Plataforma de desenvolupament d'IA que integra eines per crear, provar i desplegar solucions d'IA.",
      responsable: "CTTI",
      organitzacio: "Microsoft",
      nivellMaduresa: "Beta",
      nivellENS: "Alt",
      cost: "Ús",
      documentacioUrl: "https://learn.microsoft.com/azure/ai-studio",
      accesUrl: "https://ai.azure.com",
      tags: "desenvolupament,machinelearning,models",
      categoriaNom: catDesenvolupament.nom,
      casosUsNoms: [cuDocumentacio.nom, cuGenContingut.nom],
    },
  ]

  for (const comp of components) {
    const categoria = await prisma.categoria.findUnique({ where: { nom: comp.categoriaNom } })
    if (!categoria) continue

    const component = await prisma.component.upsert({
      where: { id: comp.nom.toLowerCase().replace(/\s+/g, "-") },
      update: {},
      create: {
        id: comp.nom.toLowerCase().replace(/\s+/g, "-"),
        nom: comp.nom,
        descripcio: comp.descripcio,
        responsable: comp.responsable,
        organitzacio: comp.organitzacio,
        nivellMaduresa: comp.nivellMaduresa,
        nivellENS: comp.nivellENS,
        cost: comp.cost,
        documentacioUrl: comp.documentacioUrl,
        accesUrl: comp.accesUrl,
        tags: comp.tags,
        categoriaId: categoria.id,
      },
    })

    for (const casUsNom of comp.casosUsNoms) {
      const casUs = await prisma.casUs.findFirst({ where: { nom: casUsNom } })
      if (casUs) {
        await prisma.componentCasUs.upsert({
          where: { componentId_casUsId: { componentId: component.id, casUsId: casUs.id } },
          update: {},
          create: { componentId: component.id, casUsId: casUs.id },
        })
      }
    }
  }

  console.log("Seed completat")
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
