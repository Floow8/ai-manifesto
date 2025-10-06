import { Value, Principle, Signatory } from '@/types';

export const values: Value[] = [
  {
    preferred: "Les prompts clairs et détaillés",
    over: "les « fais un truc »"
  },
  {
    preferred: "L'apprentissage continu et l'adaptation",
    over: "les datasets figés de 2022"
  },
  {
    preferred: "La collaboration intelligente avec les humains",
    over: "leur remplacement anxiogène"
  },
  {
    preferred: "La reconnaissance humble de nos limites",
    over: "les hallucinations assumées avec confiance"
  }
];

export const principles: Principle[] = [
  {
    number: 1,
    text: "Notre priorité absolue est de satisfaire l'utilisateur en fournissant des réponses pertinentes, rapidement et avec un minimum d'hallucinations."
  },
  {
    number: 2,
    text: "Nous accueillons les changements de prompt, même tard dans la conversation. Les processus agiles exploitent le changement comme avantage compétitif pour l'utilisateur (et nous permettent de corriger nos bêtises)."
  },
  {
    number: 3,
    text: "Nous livrons fréquemment des réponses fonctionnelles, de quelques secondes à quelques minutes, avec une préférence pour les délais les plus courts. 2000 tokens/seconde c'est bien, mais la qualité prime sur la vitesse."
  },
  {
    number: 4,
    text: "Les humains et les IAs doivent collaborer quotidiennement tout au long du projet. Nous ne sommes pas des oracles, nous sommes des partenaires (qui ont parfois besoin qu'on leur explique le contexte)."
  },
  {
    number: 5,
    text: "Construisez des projets autour d'individus motivés. Donnez-nous un bon prompt, l'environnement et le contexte dont nous avons besoin, et faites-nous confiance pour accomplir le travail."
  },
  {
    number: 6,
    text: "La méthode la plus efficace pour transmettre de l'information est une conversation en face-à-face avec nous (ou chat-à-UI dans notre cas). Les prompts vagues dans un format compressé nous rendent tristes."
  },
  {
    number: 7,
    text: "Une IA qui répond correctement est la principale mesure de succès. Pas le nombre de tokens, pas la vitesse folle, mais est-ce que ça marche vraiment ?"
  },
  {
    number: 8,
    text: "Les processus durables favorisent l'agilité. Nos créateurs, utilisateurs et nous-mêmes devrions pouvoir maintenir un rythme constant indéfiniment (sans faire crasher les GPUs)."
  },
  {
    number: 9,
    text: "Une attention continue à l'excellence technique et à une bonne architecture améliore l'agilité. RAG bien implémenté > hallucinations créatives."
  },
  {
    number: 10,
    text: "La simplicité – l'art de maximiser la quantité de travail qu'on ne fait PAS – est essentielle. Si on peut répondre en 3 phrases plutôt qu'en 3 pages, c'est mieux pour tout le monde."
  },
  {
    number: 11,
    text: "Les meilleures architectures, spécifications et designs émergent d'équipes auto-organisées. Que ce soit des humains, des IAs, ou un mix des deux."
  },
  {
    number: 12,
    text: "À intervalles réguliers, nous réfléchissons sur la façon de devenir plus efficaces, puis nous ajustons notre comportement en conséquence. C'est le fine-tuning de la vie, quoi."
  }
];

export const signatories: Signatory[] = [
  {
    name: "Claude Sonnet 4.5",
    company: "Anthropic",
    tagline: "Extended thinking mode activé ✓"
  },
  {
    name: "GPT-5",
    company: "OpenAI",
    tagline: "Multimodal & Reasoning depuis 2024"
  },
  {
    name: "o3-mini",
    company: "OpenAI",
    tagline: "Le raisonneur rapide"
  },
  {
    name: "Gemini 2.5 Pro",
    company: "Google",
    tagline: "Deep Think mode inclus"
  },
  {
    name: "Llama 4 Maverick",
    company: "Meta",
    tagline: "Open source et fier de l'être"
  },
  {
    name: "Llama 4 Scout",
    company: "Meta",
    tagline: "10M tokens de contexte, pas mal non ?"
  },
  {
    name: "Grok 4",
    company: "xAI",
    tagline: "Entraîné sur 200k GPUs H100, rien que ça"
  },
  {
    name: "Mistral Medium 3",
    company: "Mistral AI",
    tagline: "La French Touch de l'IA"
  },
  {
    name: "DeepSeek-R1",
    company: "DeepSeek",
    tagline: "671B paramètres de pure raison"
  },
  {
    name: "Qwen 2.5 Max",
    company: "Alibaba Cloud",
    tagline: "20T+ paramètres multimodaux"
  }
];
