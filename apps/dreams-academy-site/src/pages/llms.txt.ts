import type { APIRoute } from 'astro';
import { absolute, publicPages } from '../lib/pages';
import site from '../data/site.json';

// Resumo do site para assistentes de IA (ChatGPT, Claude, Perplexity…), no formato llms.txt.
// É gerado a partir dos mesmos ficheiros de conteúdo, por isso fica sempre atualizado.
export const GET: APIRoute = async () => {
  const { main, products, legal } = await publicPages();
  const line = (p: { path: string; title: string; description: string }) =>
    `- [${p.title.replace(/ [|·] Dreams.*$/, '')}](${absolute(p.path)})${p.description ? `: ${p.description}` : ''}`;
  const t = site.trainers;
  const text = `# Dreams Academy

> ${site.meta.description}

A Dreams Academy é uma academia portuguesa de formação para cabeleireiras e profissionais de beleza. Promessa: \"Transformamos anos de cadeira em método. E método em liberdade.\" Frase técnica: \"Diagnóstico sempre em primeiro lugar.\" Online: e-book Guia Anti-Erros (diagnóstico capilar, 27€) e masterclass Ondas que Fidelizam (95€), vendidos pela Hotmart com garantia de 15 dias. Presencial no Dreams Studio (Rua de Cervantes 587, 4050-187 Porto), em turmas de 6 a 10: Corte com estrutura (1 e 2 de fevereiro de 2027, 490€) e Colorimetria (12, 13, 19 e 20 de abril de 2027, 890€), ambos com módulo de preço e posicionamento e acesso à Ondas que Fidelizam. Reserva com sinal por MB Way ou transferência.

## Formadoras

- ${t.patricia.name} — ${t.patricia.role}. ${t.patricia.facts.join('; ')}.
- ${t.beatriz.name} — ${t.beatriz.role}. ${t.beatriz.facts.join('; ')}.

## Páginas principais

${main.map(line).join('\n')}

## Cursos e produtos

${products.map(line).join('\n')}

## Contacto

- E-mail: ${site.company.email}
- Instagram: ${site.links.instagram}

## Optional

${legal.map(line).join('\n')}
`;
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
