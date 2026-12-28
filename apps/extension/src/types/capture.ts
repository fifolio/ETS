export interface OutlineNode {
  label: string
  /** Tag plus classes: siblings with the same signature are collapsed. */
  signature: string
  /** Visible text inside this element, children included. */
  textLength: number
  /** Start of the text written directly in this element. */
  preview: string
  children: OutlineNode[]
}

export interface Landmark {
  label: string
  textLength: number
  selector: string
}

export interface LandmarkChain {
  title: string
  chain: Landmark[]
}
