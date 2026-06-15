import type { GlossaryTerm } from '@/types'

export const glossaryTerms: GlossaryTerm[] = [
  {
    id: 'token',
    term: 'Token',
    category: 'llm',
    feynmanSimple:
      'Token je najmanji komad teksta koji model razume — može biti reč, deo reči, ili znak.',
    feynmanAnalogy:
      'Kao LEGO kockice: umesto da gradiš kuću od jednog bloka, sklapaš je od manjih delova koje model već poznaje.',
    technical:
      'Diskretna jedinica u vokabularu tokenizer-a. BPE/WordPiece algoritmi dele tekst u subword jedinice sa fiksnim ID-jevima.',
    relatedTerms: ['BPE', 'vokabular', 'context window'],
  },
  {
    id: 'embedding',
    term: 'Embedding',
    category: 'llm',
    feynmanSimple:
      'Brojevi koji predstavljaju značenje reči. Slične reči imaju slične brojeve.',
    feynmanAnalogy:
      'Koordinate na mapi: "pas" i "mačka" su blizu jer su oba životinje, ali daleko od "automobil".',
    technical:
      'Gusta vektorska reprezentacija u R^d prostoru. Učena tokom pre-training-a; omogućava semantičku sličnost preko kosinusne distance.',
    relatedTerms: ['vector', 'semantic search', 'RAG'],
  },
  {
    id: 'attention',
    term: 'Attention',
    category: 'llm',
    feynmanSimple:
      'Svaka reč u rečenici "gleda" ostale reči i odlučuje koliko su joj bitne za razumevanje.',
    feynmanAnalogy:
      'U biblioteci čitaš rečenicu i tvoj pogled skače na ključne reči — to je attention weight.',
    technical:
      'Scaled dot-product attention: Attention(Q,K,V) = softmax(QK^T / √d_k)V. Multi-head omogućava paralelne perspektive.',
    relatedTerms: ['Transformer', 'Query', 'Key', 'Value'],
  },
  {
    id: 'transformer',
    term: 'Transformer',
    category: 'llm',
    feynmanSimple:
      'Arhitektura neuronske mreže koja obrađuje ceo tekst odjednom, ne reč po reč.',
    feynmanAnalogy:
      'Orchestra gde svi muzičari sviraju istovremeno i slušaju jedni druge — ne solo izvođač.',
    technical:
      'Encoder-decoder ili decoder-only arhitektura sa self-attention layerima, FFN, residual connections i layer norm.',
    relatedTerms: ['attention', 'GPT', 'BERT'],
  },
  {
    id: 'fine-tuning',
    term: 'Fine-tuning',
    category: 'llm',
    feynmanSimple:
      'Uzmeš već naučen model i dodatno ga učiš za specifičan zadatak.',
    feynmanAnalogy:
      'Generalni lekar koji se specijalizuje za kardiologiju — osnove zna, ali dodaje ekspertizu.',
    technical:
      'Supervised fine-tuning (SFT) ili RLHF na task-specific datasetu. LoRA/QLoRA smanjuju broj trainable parametara.',
    relatedTerms: ['pre-training', 'LoRA', 'RLHF'],
  },
  {
    id: 'cicd',
    term: 'CI/CD',
    category: 'devops',
    feynmanSimple:
      'Automatski sistem koji testira i objavljuje kod svaki put kad nešto promeniš.',
    feynmanAnalogy:
      'Fabrička traka: staviš delove (commit), mašina sastavi (build), proveri kvalitet (test), pošalje kupcu (deploy).',
    technical:
      'Continuous Integration (automated build+test on merge) + Continuous Delivery/Deployment (automated release to staging/prod).',
    relatedTerms: ['pipeline', 'artifact', 'GitHub Actions'],
  },
  {
    id: 'container',
    term: 'Container',
    category: 'devops',
    feynmanSimple:
      'Zatvorena kutija sa aplikacijom i svim što joj treba — radi isto svuda.',
    feynmanAnalogy:
      'Shipping kontejner: šta god staviš unutra, prevozi se standardno bilo kojim brodom (serverom).',
    technical:
      'Izolovan proces sa vlastitim filesystemom, network namespace-om. Image = immutable layers; container = running instance.',
    relatedTerms: ['Docker', 'Kubernetes', 'image'],
  },
  {
    id: 'kubernetes',
    term: 'Kubernetes (K8s)',
    category: 'devops',
    feynmanSimple:
      'Menadžer koji drži tvoje aplikacije žive, skalira ih i popravlja kad padnu.',
    feynmanAnalogy:
      'Dirigent orkestra koji zna ko svira, zamenjuje bolesnog muzičara i dodaje još kad publika raste.',
    technical:
      'Container orchestration platform. Upravlja Pod-ovima, Deployments, Services, Ingress, HPA, i desired state reconciliation.',
    relatedTerms: ['pod', 'deployment', 'service'],
  },
  {
    id: 'mlops',
    term: 'MLOps',
    category: 'mlops',
    feynmanSimple:
      'DevOps za mašinsko učenje — automatizuje ceo životni ciklus modela.',
    feynmanAnalogy:
      'Ako je DevOps fabrika za softver, MLOps je fabrika za "pametne" proizvode koji uče iz podataka.',
    technical:
      'Prakse i alati za CI/CD/CT (continuous training), model registry, monitoring, data versioning, i reproducible pipelines.',
    relatedTerms: ['pipeline', 'model registry', 'feature store'],
  },
  {
    id: 'rag',
    term: 'RAG',
    category: 'mlops',
    feynmanSimple:
      'Model prvo potraži relevantne informacije u bazi, pa onda odgovori koristeći te podatke.',
    feynmanAnalogy:
      'Student koji pre ispita pročita relevantne stranice udžbenika, pa odgovara — ne pamti sve napamet.',
    technical:
      'Retrieval-Augmented Generation: query → embed → vector search → top-k chunks → prompt augmentation → LLM generation.',
    relatedTerms: ['embedding', 'vector DB', 'chunking'],
  },
  {
    id: 'vector-db',
    term: 'Vector Database',
    category: 'mlops',
    feynmanSimple:
      'Baza podataka koja traži slične stvari po značenju, ne po tačnom tekstu.',
    feynmanAnalogy:
      'Bibliotekar koji pronalazi knjige na sličnu temu, čak i ako koriste drugačije reči.',
    technical:
      'Specijalizovana DB sa ANN indeksima (HNSW, IVF) za brzu pretragu po kosinusnoj/euklidskoj distanci u embedding prostoru.',
    relatedTerms: ['embedding', 'RAG', 'semantic search'],
  },
  {
    id: 'gpu',
    term: 'GPU',
    category: 'general',
    feynmanSimple:
      'Čip dizajniran da radi mnogo jednostavnih operacija paralelno — savršen za AI.',
    feynmanAnalogy:
      'Umesto jednog genijalnog matematičara (CPU), imaš hiljade radnika koji sabiraju brojeve istovremeno.',
    technical:
      'Grafika + paralelna aritmetika. CUDA/ROCm omogućava GPU compute. Ključan za training i inference LLM-ova.',
    relatedTerms: ['CUDA', 'inference', 'training'],
  },
]
