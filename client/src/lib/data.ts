/**
 * Cap News Network - Sample Data Store
 * Design: Sleek Dark Newsroom Aesthetic
 */

import { Article, Submission } from './types';

export const sampleArticles: Article[] = [
  {
    id: '1',
    title: 'BREAKING: Where Is Bob? Rumors Suggest Disappearance After Colin Was Said to Have Been Married',
    excerpt:
      'Reports are swirling that Bob vanished after emotional developments linked to Colin. Witnesses claim the heartbreak was visible almost immediately.',
    content: `Bob has reportedly gone missing from his usual circles after rumors began spreading that Colin was said to have been married.

Sources close to the situation say the emotional damage may have started long before the disappearance. According to several anonymous publishers, Bob never fully recovered after his ex, who was once known for feeding polony to the bros, left him behind.

Fresh allegations now suggest Bob was spotted in the streets with another concubine, though details remain unconfirmed. Some say he is currently in Harare, while others insist he is definitely not in Blues.

With Bob's absence now causing widespread concern, Allen has reportedly taken over the position of being the shortest in the friend group.

At this time, the newsroom continues to monitor developments closely. Anyone with information is encouraged to come forward.`,
    author: 'Anonymous Publisher',
    category: 'breaking',
    status: 'published',
    createdAt: '2026-03-17T04:30:00Z',
    publishedAt: '2026-03-17T04:30:00Z',
    tags: ['bob', 'disappearance', 'heartbreak', 'colin'],
    imageUrl: '/Smambha.jpg',
  },
  {
    id: '2',
    title: 'CONFIRMED: Mletso and Cos Have Found Soulmates',
    excerpt:
      'Rumors have it that Lebani Dube from Pumula North and Cosmas Ncube from Pumula South have found the loves of their lives.',
    content: `Rumors coming in from trusted sources suggest that Mletso and Cos have officially entered a new chapter.

It is being alleged that Lebani Dube from Pumula North, Bulawayo, and Cosmas Ncube from Pumula South, Bulawayo, have found the loves of their lives.

As the boys, we are glad to hear this development and expectations are already rising. Some are even boldly saying uncle duties may be approaching sooner than expected.

While no full press conference has been held, the mood around the newsroom is positive. This may be one of the few wholesome stories to come out of the network this year.

We extend our congratulations in advance and remain on standby for further updates.`,
    author: 'Cap News Love Desk',
    category: 'confirmed',
    status: 'published',
    createdAt: '2026-03-16T22:15:00Z',
    publishedAt: '2026-03-16T22:15:00Z',
    tags: ['mletso', 'cos', 'love', 'relationships'],
    imageUrl: '/roses.jpg',
  },
  {
    id: '3',
    title: "INVESTIGATION: Is PPC Claiming Andile Sibanda's Hair?",
    excerpt:
      "Allegations are coming in that since Andile from Mpopoma took a job with PPC, his hair has been noticeably unpopulating.",
    content: `A serious investigation is now underway after allegations emerged that PPC may be claiming Andile Sibanda's hair.

Since Andile from Mpopoma reportedly took up work with PPC, multiple observers have noticed what they describe as a visible reduction in hair population.

Some believe the issue may simply be stress caused by the responsibility that comes with the job. Others, however, are refusing to rule out more mysterious explanations.

One source told Cap News Network, "We do not want to jump to conclusions, but the evidence on the head appears to be changing."

At this time, no official statement has been released on whether the situation is temporary, work-related, or part of a larger pattern. Our thoughts and prayers remain with him as this investigation continues.`,
    author: 'Industrial Affairs Desk',
    category: 'investigation',
    status: 'published',
    createdAt: '2026-03-15T18:45:00Z',
    publishedAt: '2026-03-15T18:45:00Z',
    tags: ['andile', 'ppc', 'hairline', 'investigation'],
    imageUrl: '/Jali.png',
  },
  {
    id: '4',
    title: 'INVESTIGATION: Is Mletso Really Broke?',
    excerpt:
      'Lebani Dube has reportedly been spotted eating leftovers and attending weddings where he is not even a relative in South Africa.',
    content: `A new investigation has been opened into the financial state of Mletso, also known in some circles as Lebani Dube, who left Zimbabwe for greener pastures.

However, recent sightings have raised serious questions about just how green those pastures really are.

Witnesses claim Mletso has been seen eating leftovers and attending weddings in South Africa where he is allegedly not even related to the families involved.

One concerned citizen asked the question now shaking the newsroom: "Are the pastures really green?"

Others say these may simply be acts of financial wisdom and survival. But until official clarification is given, the allegations remain active and under review.

Cap News Network will continue monitoring the matter closely.`,
    author: 'Concerned Citizens Desk',
    category: 'investigation',
    status: 'published',
    createdAt: '2026-03-14T12:00:00Z',
    publishedAt: '2026-03-14T12:00:00Z',
    tags: ['mletso', 'lebani', 'south-africa', 'investigation'],
    imageUrl: '/Lebani.PNG',
  },
];

export const sampleSubmissions: Submission[] = [];

export const breakingNews: Array<{
  id: string;
  title: string;
  status: 'breaking' | 'investigation' | 'confirmed' | 'missing';
  timestamp: string;
}> = [
  {
    id: 'bn1',
    title: 'BREAKING: Bob reportedly missing after emotional scenes',
    status: 'breaking',
    timestamp: '2026-03-17T05:15:00Z',
  },
  {
    id: 'bn2',
    title: 'CONFIRMED: Mletso and Cos have found soulmates',
    status: 'confirmed',
    timestamp: '2026-03-17T04:45:00Z',
  },
  {
    id: 'bn3',
    title: "INVESTIGATION: PPC accused of claiming Andile's hair",
    status: 'investigation',
    timestamp: '2026-03-17T04:00:00Z',
  },
  {
    id: 'bn4',
    title: 'INVESTIGATION: Are the South African pastures really green for Mletso?',
    status: 'investigation',
    timestamp: '2026-03-17T03:30:00Z',
  },
];