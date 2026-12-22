import {
  forceCenter,
  forceCollide,
  forceLink,
  forceManyBody,
  forceSimulation,
  forceX,
  forceY,
} from 'd3-force'

export const NETWORK_WIDTH = 900
export const NETWORK_HEIGHT = 540

export function layoutPaperNetwork(network, width = NETWORK_WIDTH, height = NETWORK_HEIGHT) {
  const nodes = (network?.nodes || []).map(node => ({ ...node }))
  if (!nodes.length) return { nodes: [], links: [], width, height }
  const ids = new Set(nodes.map(node => node.id))
  const links = (network?.edges || [])
    .filter(link => ids.has(link.source) && ids.has(link.target) && link.source !== link.target)
    .map(link => ({ ...link }))

  const degree = new Map(nodes.map(node => [node.id, 0]))
  for (const link of links) {
    degree.set(link.source, (degree.get(link.source) || 0) + 1)
    degree.set(link.target, (degree.get(link.target) || 0) + 1)
  }

  const simulation = forceSimulation(nodes)
    .force('link', forceLink(links)
      .id(node => node.id)
      .distance(link => link.kind === 'relation' ? 102 : link.kind === 'question' ? 110 : 84)
      .strength(link => link.kind === 'relation' ? 0.6 : link.kind === 'question' ? 0.42 : 0.18))
    .force('charge', forceManyBody().strength(-270))
    .force('collide', forceCollide().radius(node => 12 + Math.min(8, Math.sqrt(degree.get(node.id) || 0) * 2.4) + 34))
    .force('center', forceCenter(width / 2, height / 2))
    .force('x', forceX(width / 2).strength(0.035))
    .force('y', forceY(height / 2).strength(0.055))
    .stop()

  for (let i = 0; i < 240; i++) simulation.tick()
  simulation.stop()

  const padX = 54
  const padY = 42
  const xs = nodes.map(node => node.x)
  const ys = nodes.map(node => node.y)
  const minX = Math.min(...xs)
  const maxX = Math.max(...xs)
  const minY = Math.min(...ys)
  const maxY = Math.max(...ys)
  const spanX = Math.max(1, maxX - minX)
  const spanY = Math.max(1, maxY - minY)
  const scale = Math.min((width - padX * 2) / spanX, (height - padY * 2) / spanY)
  const offsetX = padX + (width - padX * 2 - spanX * scale) / 2
  const offsetY = padY + (height - padY * 2 - spanY * scale) / 2
  for (const node of nodes) {
    node.x = offsetX + (node.x - minX) * scale
    node.y = offsetY + (node.y - minY) * scale
  }

  return {
    width,
    height,
    nodes: nodes.map(node => ({
      ...node,
      degree: degree.get(node.id) || 0,
      radius: 7 + Math.min(8, Math.sqrt(degree.get(node.id) || 0) * 2.4),
      x: Number.isFinite(node.x) ? node.x : width / 2,
      y: Number.isFinite(node.y) ? node.y : height / 2,
    })),
    links: links.map(link => ({
      ...link,
      source: typeof link.source === 'object' ? link.source.id : link.source,
      target: typeof link.target === 'object' ? link.target.id : link.target,
    })),
  }
}

export function wrapNetworkLabel(title, maxLength = 26) {
  const words = String(title || '').replace(/\s+/g, ' ').trim().split(' ')
  if (words.length === 1) {
    const word = words[0]
    if (word.length <= maxLength) return [word]
    if (word.length <= maxLength * 2) return [word.slice(0, maxLength), word.slice(maxLength)]
    return [`${word.slice(0, maxLength - 1)}…`]
  }
  const lines = []
  let line = ''
  for (const word of words) {
    if (!line) line = word
    else if (`${line} ${word}`.length <= maxLength) line = `${line} ${word}`
    else {
      lines.push(line)
      line = word
    }
  }
  if (line) lines.push(line)
  if (lines.length <= 2) return lines
  const second = `${lines.slice(1).join(' ')}`
  return [lines[0], second.length > maxLength ? `${second.slice(0, maxLength - 1)}…` : second]
}
