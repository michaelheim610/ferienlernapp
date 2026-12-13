import type { Subject, Topic } from '../lib/types'
import { matheTopics } from './exercises/mathe'
import { deutschTopics } from './exercises/deutsch'
import { englishTopics } from './exercises/english'
import { englishTestTopics } from './exercises/english-test'

export const allTopics: Topic[] = [...matheTopics, ...deutschTopics, ...englishTestTopics, ...englishTopics]

export const subjects: { id: Subject; title: string; emoji: string; color: string }[] = [
  { id: 'mathe', title: 'Mathe', emoji: '🚀', color: 'var(--violet)' },
  { id: 'deutsch', title: 'Deutsch', emoji: '📚', color: 'var(--pink)' },
  { id: 'english', title: 'English', emoji: '🇬🇧', color: 'var(--blue)' }
]

export function topicsOf(subject: Subject): Topic[] {
  // Lernpfad-Themen (z. B. Test-Vorbereitung) zuerst, danach die normalen Missionen.
  return allTopics
    .filter((t) => t.subject === subject)
    .sort((a, b) => (a.path ? 0 : 1) - (b.path ? 0 : 1) || a.index - b.index)
}

export function topicById(id: string): Topic | undefined {
  return allTopics.find((t) => t.id === id)
}
