/*
 * Coleções de conteúdo do site Sampa Empreende. TODO o texto editável fica em src/content/paginas/:
 *
 *   inicio.md  → página Sampa Empreende (raiz do site)
 *
 * O build falha com uma mensagem clara se faltar um campo.
 * As seções da página entram aqui uma a uma, conforme forem montadas (Figma: frame 412:24382).
 */
import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const inicio = defineCollection({
  loader: glob({ pattern: 'inicio.md', base: './src/content/paginas' }),
  schema: z.object({
    titulo: z.string(),
    descricao: z.string(),
    hero: z.object({ etiqueta: z.string(), titulo: z.string(), texto: z.string() }),
    /** Links do submenu (Figma: duas linhas abaixo do menu). Link vazio = pendente. */
    submenu: z.array(z.object({ rotulo: z.string(), link: z.string().default('') })).min(1),
  }),
});

export const collections = { inicio };
