import { useMemo, useState } from 'react'
import { ChevronDown, ChevronRight, ChevronsDownUp, ChevronsUpDown, GitBranch, Sparkles } from 'lucide-react'
import type { MindMapNode } from '../types'
import { BiDiText } from './BiDiText'

function collectAllNodes(root: MindMapNode): Map<string, MindMapNode> {
  const map = new Map<string, MindMapNode>()
  const walk = (node: MindMapNode) => {
    map.set(node.id, node)
    if (node.children) {
      for (const child of node.children) {
        walk(child)
      }
    }
  }
  walk(root)
  return map
}

export function MindMap({
  title,
  subtitle,
  root,
}: {
  title: string
  subtitle?: string
  root: MindMapNode
}) {
  const branches = useMemo(() => root.children ?? [], [root.children])
  const nodeMap = useMemo(() => collectAllNodes(root), [root])

  const defaultSelectedId = useMemo(() => {
    if (root.note) return root.id
    for (const branch of branches) {
      if (branch.note) return branch.id
      if (branch.children) {
        for (const leaf of branch.children) {
          if (leaf.note) return leaf.id
        }
      }
    }
    return root.id
  }, [root.id, root.note, branches])

  const [selectedId, setSelectedId] = useState<string>(defaultSelectedId)
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({})

  const selectedNode = nodeMap.get(selectedId) ?? root

  const allCollapsed =
    branches.length > 0 && branches.every((b) => Boolean(collapsed[b.id]))

  function toggleAllBranches() {
    if (allCollapsed) {
      setCollapsed({})
    } else {
      const next: Record<string, boolean> = {}
      for (const b of branches) {
        next[b.id] = true
      }
      setCollapsed(next)
    }
  }

  function toggleBranch(branchId: string) {
    setCollapsed((prev) => ({ ...prev, [branchId]: !prev[branchId] }))
  }

  return (
    <section className="mindmap-card">
      <div className="row between wrap" style={{ gap: 12 }}>
        <div className="stack-sm" style={{ gap: 4 }}>
          <span className="eyebrow">
            <GitBranch size={15} aria-hidden />
            Interactive Mind Map
          </span>
          <h4 style={{ fontSize: 'var(--text-lg)' }}>
            <BiDiText text={title} />
          </h4>
          {subtitle && (
            <div className="muted" style={{ fontSize: 14.5 }}>
              <BiDiText text={subtitle} block />
            </div>
          )}
        </div>

        {branches.length > 0 && (
          <button
            type="button"
            className="btn btn-sm"
            onClick={toggleAllBranches}
          >
            {allCollapsed ? (
              <>
                <ChevronsUpDown size={15} aria-hidden />
                Expand All
              </>
            ) : (
              <>
                <ChevronsDownUp size={15} aria-hidden />
                Collapse All
              </>
            )}
          </button>
        )}
      </div>

      <div className="mindmap-tree">
        <button
          type="button"
          className="mm-root"
          onClick={() => setSelectedId(root.id)}
          style={{
            border: selectedId === root.id ? '2px solid #93c5fd' : '2px solid transparent',
            cursor: 'pointer',
            width: '100%',
            textAlign: 'start',
          }}
        >
          <div>
            <strong style={{ display: 'block' }}>
              <BiDiText text={root.label} />
            </strong>
            {root.sublabel && (
              <span style={{ display: 'block', marginTop: 2 }}>
                <BiDiText text={root.sublabel} />
              </span>
            )}
          </div>
          <span className="badge" style={{ background: 'rgba(255,255,255,0.16)', color: '#fff', borderColor: 'rgba(255,255,255,0.28)' }}>
            {branches.length} {branches.length === 1 ? 'branch' : 'branches'}
          </span>
        </button>

        {branches.length > 0 && (
          <div className="mm-branches">
            {branches.map((branch) => {
              const isCollapsed = Boolean(collapsed[branch.id])
              const toneCls = branch.tone && branch.tone !== 'blue' ? ` ${branch.tone}` : ''
              const isBranchSelected = selectedId === branch.id
              const leaves = branch.children ?? []

              return (
                <div
                  key={branch.id}
                  className={`mm-branch${toneCls}`}
                  style={
                    isBranchSelected
                      ? { boxShadow: '0 0 0 2px var(--accent-border)' }
                      : undefined
                  }
                >
                  <div className="row between" style={{ gap: 8, alignItems: 'flex-start' }}>
                    <button
                      type="button"
                      className="mm-branch-btn"
                      onClick={() => {
                        setSelectedId(branch.id)
                        if (isCollapsed) toggleBranch(branch.id)
                      }}
                    >
                      <div>
                        <strong style={{ display: 'block' }}>
                          <BiDiText text={branch.label} />
                        </strong>
                        {branch.sublabel && (
                          <span className="en-sub" style={{ display: 'block', fontSize: 13 }}>
                            {branch.sublabel}
                          </span>
                        )}
                      </div>
                    </button>

                    {leaves.length > 0 && (
                      <button
                        type="button"
                        className="btn btn-ghost btn-sm"
                        style={{ padding: '4px 6px', flexShrink: 0 }}
                        onClick={() => toggleBranch(branch.id)}
                        aria-expanded={!isCollapsed}
                        aria-label={isCollapsed ? `Expand ${branch.label}` : `Collapse ${branch.label}`}
                      >
                        {isCollapsed ? <ChevronRight size={16} /> : <ChevronDown size={16} />}
                      </button>
                    )}
                  </div>

                  {!isCollapsed && leaves.length > 0 && (
                    <div className="mm-leaves">
                      {leaves.map((leaf) => {
                        const isLeafSelected = selectedId === leaf.id
                        return (
                          <div key={leaf.id} className="stack-sm" style={{ gap: 6 }}>
                            <button
                              type="button"
                              className={`mm-leaf${isLeafSelected ? ' selected' : ''}`}
                              onClick={() => setSelectedId(leaf.id)}
                            >
                              <div style={{ fontWeight: isLeafSelected ? 700 : 500 }}>
                                <BiDiText text={leaf.label} />
                              </div>
                              {leaf.sublabel && (
                                <div className="en-sub" style={{ fontSize: 13, marginTop: 2 }}>
                                  {leaf.sublabel}
                                </div>
                              )}
                            </button>

                            {leaf.children && leaf.children.length > 0 && (
                              <div
                                style={{
                                  display: 'flex',
                                  flexDirection: 'column',
                                  gap: 5,
                                  paddingInlineStart: 14,
                                  borderInlineStart: '2px solid var(--border)',
                                }}
                              >
                                {leaf.children.map((sub) => {
                                  const isSubSelected = selectedId === sub.id
                                  return (
                                    <button
                                      key={sub.id}
                                      type="button"
                                      className={`mm-leaf${isSubSelected ? ' selected' : ''}`}
                                      style={{ fontSize: 13.5, padding: '6px 10px' }}
                                      onClick={() => setSelectedId(sub.id)}
                                    >
                                      <BiDiText text={sub.label} />
                                    </button>
                                  )
                                })}
                              </div>
                            )}
                          </div>
                        )
                      })}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        )}
      </div>

      <div className="mm-detail-drawer" role="region" aria-live="polite">
        <div className="row between wrap" style={{ gap: 8, marginBottom: 6 }}>
          <strong className="row" style={{ gap: 6, color: 'var(--accent)', fontSize: 15.5 }}>
            <Sparkles size={16} aria-hidden />
            <BiDiText text={selectedNode.label} />
          </strong>
          {selectedNode.sublabel && <span className="en-sub">{selectedNode.sublabel}</span>}
        </div>
        <div style={{ margin: 0 }}>
          {selectedNode.note ? (
            <BiDiText text={selectedNode.note} block />
          ) : (
            <span className="muted">Click any node to inspect its explanation.</span>
          )}
        </div>
      </div>
    </section>
  )
}
