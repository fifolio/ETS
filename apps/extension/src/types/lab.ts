export interface NodeRecord {
  /** A fingerprint of the element's text, so two jobs can be compared cheaply. */
  hash: number
  length: number
  preview: string
}
    
export type NodeMap = Map<string, NodeRecord>

export type StoredNode = [hash: number, length: number, preview: string]

export interface StoredSnapshot {
  url: string
  capturedAt: number
  nodes: Record<string, StoredNode>
}

export interface Outline {
  text: string
  changedCount: number
  truncated: boolean
}

export type OutlineItem =
  | { kind: "text"; text: string }
  | { kind: "element"; element: Element; path: string }

export interface OutlineContext {
  current: NodeMap
  previous: NodeMap
  lines: string[]
  size: number
  truncated: boolean
}