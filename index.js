import { registerPaperTrail } from './lib/tools.js'

export const name = 'dsh-paper-trail'
export const inject = ['tools', 'systemPrompt', 'commands']

export function apply(ctx) {
  registerPaperTrail(ctx)
}
