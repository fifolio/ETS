import type { NodeMap, StoredSnapshot } from "~types/lab"

export function toStored(url: string, nodes: NodeMap): StoredSnapshot {
  const stored: StoredSnapshot["nodes"] = {}
  for (const [path, node] of nodes) stored[path] = [node.hash, node.length, node.preview]
  return { url, capturedAt: Date.now(), nodes: stored }
}

export function fromStored(snapshot: StoredSnapshot): NodeMap {
  const nodes: NodeMap = new Map()
  for (const [path, [hash, length, preview]] of Object.entries(snapshot.nodes)) {
    nodes.set(path, { hash, length, preview })
  }
  return nodes
}