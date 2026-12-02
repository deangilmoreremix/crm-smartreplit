const EMBEDDING_MODEL = 'text-embedding-3-small';
const BATCH_SIZE = 256; // the server's per-request limit

// Vectors already fetched in this session, keyed by the exact text, so repeat searches don't re-embed
const embeddingCache = new Map<string, number[]>();

/** Embeds many texts with one request per 256 (instead of one per text), reusing cached vectors. */
async function createEmbeddings(texts: string[]): Promise<number[][]> {
  const missing = Array.from(new Set(texts.filter((t) => !embeddingCache.has(t))));
  for (let i = 0; i < missing.length; i += BATCH_SIZE) {
    const chunk = missing.slice(i, i + BATCH_SIZE);
    const response = await fetch('/api/openai/embeddings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ texts: chunk, model: EMBEDDING_MODEL }),
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok || !Array.isArray(data.embeddings)) {
      throw new Error(data.message || data.error || `API error: ${response.statusText}`);
    }
    chunk.forEach((text, index) => embeddingCache.set(text, data.embeddings[index]));
  }
  return texts.map((t) => embeddingCache.get(t)!);
}

export const useOpenAIEmbeddings = () => {
  const createEmbedding = async (text: string) => {
    try {
      const response = await fetch('/api/openai/embeddings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          text: text,
          model: 'text-embedding-3-small',
        }),
      });

      if (!response.ok) {
        throw new Error(`API error: ${response.statusText}`);
      }

      const data = await response.json();
      return data.embedding;
    } catch (error) {
      throw error;
    }
  };

  const semanticSearch = async (query: string, documents: string[]) => {
    try {
      // Create embeddings for query and documents
      const queryEmbedding = await createEmbedding(query);
      const documentEmbeddings = await createEmbeddings(documents);

      // Calculate cosine similarity
      const similarities = documentEmbeddings.map((docEmb, index) => {
        const similarity = cosineSimilarity(queryEmbedding, docEmb);
        return { index, similarity, document: documents[index] };
      });

      // Sort by similarity (highest first)
      return similarities.sort((a, b) => b.similarity - a.similarity);
    } catch (error) {
      throw error;
    }
  };

  const createContactEmbeddings = async (contacts: any[]) => {
    const texts = contacts.map(
      (contact) =>
        `${contact.name} ${contact.email} ${contact.company} ${contact.position} ${contact.notes || ''} ${contact.industry || ''} ${contact.location || ''}`
    );
    const vectors = await createEmbeddings(texts);
    return contacts.map((contact, i) => ({ contactId: contact.id, embedding: vectors[i] }));
  };

  const createDealEmbeddings = async (deals: any[]) => {
    const texts = deals.map(
      (deal) => `${deal.title} ${deal.company} ${deal.contact} ${deal.stage} ${deal.priority} ${deal.value}`
    );
    const vectors = await createEmbeddings(texts);
    return deals.map((deal, i) => ({ dealId: deal.id, embedding: vectors[i] }));
  };

  const searchContacts = async (query: string, contactEmbeddings: any[], contactsById: any) => {
    const queryEmbedding = await createEmbedding(query);
    const results = [];

    for (const contactEmb of contactEmbeddings) {
      const contact = contactsById[contactEmb.contactId];
      if (contact) {
        const similarity = cosineSimilarity(queryEmbedding, contactEmb.embedding);
        results.push({
          contact,
          score: similarity,
        });
      }
    }

    return results.sort((a, b) => b.score - a.score);
  };

  const searchDeals = async (query: string, dealEmbeddings: any[], dealsById: any) => {
    const queryEmbedding = await createEmbedding(query);
    const results = [];

    for (const dealEmb of dealEmbeddings) {
      const deal = dealsById[dealEmb.dealId];
      if (deal) {
        const similarity = cosineSimilarity(queryEmbedding, dealEmb.embedding);
        results.push({
          deal,
          score: similarity,
        });
      }
    }

    return results.sort((a, b) => b.score - a.score);
  };

  return {
    createEmbedding,
    semanticSearch,
    createContactEmbeddings,
    createDealEmbeddings,
    searchContacts,
    searchDeals,
  };
};

// Helper function to calculate cosine similarity
function cosineSimilarity(a: number[], b: number[]): number {
  const dotProduct = a.reduce((sum, ai, i) => sum + ai * b[i], 0);
  const magnitudeA = Math.sqrt(a.reduce((sum, ai) => sum + ai * ai, 0));
  const magnitudeB = Math.sqrt(b.reduce((sum, bi) => sum + bi * bi, 0));
  return dotProduct / (magnitudeA * magnitudeB);
}
