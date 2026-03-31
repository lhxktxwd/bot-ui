<script setup lang="ts">
import { ref, computed } from 'vue'

export interface TreeNode {
  key: string
  title: string
  children?: TreeNode[]
  disabled?: boolean
  disableCheckbox?: boolean
  isLeaf?: boolean
}

interface Props {
  data: TreeNode[]
  checkable?: boolean
  showLine?: boolean
  multiple?: boolean
  selectedKeys?: string[]
  expandedKeys?: string[]
  checkedKeys?: string[]
}

const props = withDefaults(defineProps<Props>(), {
  checkable: false,
  showLine: false,
  multiple: false,
  selectedKeys: () => [],
  expandedKeys: () => [],
  checkedKeys: () => [],
})

const emit = defineEmits<{
  'update:selectedKeys': [keys: string[]]
  'update:expandedKeys': [keys: string[]]
  'update:checkedKeys': [keys: string[]]
  select: [key: string, node: TreeNode]
  'node-click': [key: string, node: TreeNode]
  check: [key: string, node: TreeNode, checked: boolean]
  expand: [key: string, node: TreeNode, expanded: boolean]
}>()

const internalExpandedKeys = ref(new Set(props.expandedKeys))
const internalSelectedKeys = ref(new Set(props.selectedKeys))
const internalCheckedKeys = ref(new Set(props.checkedKeys))

function getDescendantKeys(node: TreeNode): string[] {
  const keys: string[] = [node.key]
  if (node.children) {
    node.children.forEach(child => {
      keys.push(...getDescendantKeys(child))
    })
  }
  return keys
}

function areAllChildrenChecked(node: TreeNode): boolean {
  if (!node.children || node.children.length === 0) return internalCheckedKeys.value.has(node.key)
  return node.children.every(areAllChildrenChecked)
}

function areSomeChildrenChecked(node: TreeNode): boolean {
  if (!node.children || node.children.length === 0) return internalCheckedKeys.value.has(node.key)
  return node.children.some(child => {
    if (internalCheckedKeys.value.has(child.key)) return true
    if (child.children && child.children.length > 0) {
      return areSomeChildrenChecked(child)
    }
    return false
  })
}

function toggleExpand(key: string, node: TreeNode) {
  const expanded = internalExpandedKeys.value.has(key)
  if (expanded) {
    internalExpandedKeys.value.delete(key)
  } else {
    internalExpandedKeys.value.add(key)
  }
  emit('update:expandedKeys', Array.from(internalExpandedKeys.value))
  emit('expand', key, node, !expanded)
}

function selectNode(key: string, node: TreeNode) {
  if (props.multiple) {
    if (internalSelectedKeys.value.has(key)) {
      internalSelectedKeys.value.delete(key)
    } else {
      internalSelectedKeys.value.add(key)
    }
  } else {
    internalSelectedKeys.value.clear()
    internalSelectedKeys.value.add(key)
  }
  emit('update:selectedKeys', Array.from(internalSelectedKeys.value))
  emit('select', key, node)
  emit('node-click', key, node)
}

function toggleCheck(key: string, node: TreeNode) {
  if (node.disabled || node.disableCheckbox) return

  const checked = internalCheckedKeys.value.has(key)
  const allDescendants = getDescendantKeys(node)

  if (checked) {
    allDescendants.forEach(k => internalCheckedKeys.value.delete(k))
  } else {
    allDescendants.forEach(k => {
      const n = findNode(props.data, k)
      if (n && !n.disabled && !n.disableCheckbox) {
        internalCheckedKeys.value.add(k)
      }
    })
  }

  emit('update:checkedKeys', Array.from(internalCheckedKeys.value))
  emit('check', key, node, !checked)
}

function findNode(nodes: TreeNode[], key: string): TreeNode | null {
  for (const node of nodes) {
    if (node.key === key) return node
    if (node.children) {
      const found = findNode(node.children, key)
      if (found) return found
    }
  }
  return null
}

function isExpanded(key: string) {
  return internalExpandedKeys.value.has(key)
}

function isSelected(key: string) {
  return internalSelectedKeys.value.has(key)
}

function isChecked(key: string) {
  return internalCheckedKeys.value.has(key)
}

function getCheckboxState(node: TreeNode): 'checked' | 'unchecked' | 'half' {
  if (!node.children || node.children.length === 0) {
    return internalCheckedKeys.value.has(node.key) ? 'checked' : 'unchecked'
  }
  if (areAllChildrenChecked(node)) return 'checked'
  if (areSomeChildrenChecked(node)) return 'half'
  return 'unchecked'
}
</script>

<template>
  <div class="tree">
    <!-- Recursive Tree Node Component -->
    <ul class="space-y-0.5">
      <template v-for="node in data" :key="node.key">
        <li class="tree-node">
          <div
            class="flex items-center py-1.5 px-2 rounded-md cursor-pointer transition-colors"
            :class="[
              isSelected(node.key) ? 'bg-secondary' : 'hover:bg-secondary/50',
            ]"
            @click="selectNode(node.key, node)"
          >
            <!-- Expand/Collapse Icon -->
            <span
              v-if="node.children && node.children.length > 0"
              class="inline-flex items-center justify-center w-5 h-5 mr-1 text-muted-foreground hover:text-foreground transition-colors"
              @click.stop="toggleExpand(node.key, node)"
            >
              <svg
                class="w-4 h-4 transition-transform duration-200"
                :class="{ 'rotate-90': isExpanded(node.key) }"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                stroke-width="1.5"
              >
                <path d="M6 4L10 8L6 12" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </span>
            <span v-else class="inline-flex w-5 h-5 mr-1" />

            <!-- Checkbox -->
            <span
              v-if="checkable && !node.disableCheckbox"
              class="inline-flex items-center justify-center w-5 h-5 mr-2 cursor-pointer"
              @click.stop="toggleCheck(node.key, node)"
            >
              <div
                class="w-4 h-4 rounded-none border transition-colors flex items-center justify-center"
                :class="[
                  getCheckboxState(node) === 'checked'
                    ? 'border-foreground bg-foreground'
                    : getCheckboxState(node) === 'half'
                    ? 'border-foreground bg-foreground'
                    : 'border-foreground bg-background',
                  node.disabled || node.disableCheckbox ? 'opacity-50 cursor-not-allowed' : '',
                ]"
              >
                <svg
                  v-if="getCheckboxState(node) === 'checked'"
                  class="w-3 h-3 text-background"
                  viewBox="0 0 8 8"
                  fill="none"
                >
                  <path
                    d="M1 4L3 6L7 2"
                    stroke="currentColor"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
                <div
                  v-else-if="getCheckboxState(node) === 'half'"
                  class="w-2 h-0.5 bg-background"
                />
              </div>
            </span>

            <!-- Node Content -->
            <span
              class="text-sm font-secondary leading-6"
              :class="[
                isSelected(node.key) ? 'text-foreground font-medium' : 'text-foreground',
                node.disabled ? 'opacity-50' : '',
              ]"
            >
              {{ node.title }}
            </span>
          </div>

          <!-- Recursive Children -->
          <div
            v-if="node.children && node.children.length > 0"
            v-show="isExpanded(node.key)"
            class="pl-4"
            :class="{ 'border-l border-border ml-4': showLine }"
          >
            <UiTree
              :data="node.children"
              :checkable="checkable"
              :show-line="showLine"
              :multiple="multiple"
              :selected-keys="selectedKeys"
              :expanded-keys="expandedKeys"
              :checked-keys="checkedKeys"
              @update:selected-keys="emit('update:selectedKeys', $event)"
              @update:expanded-keys="emit('update:expandedKeys', $event)"
              @update:checked-keys="emit('update:checkedKeys', $event)"
              @select="(k, n) => emit('select', k, n)"
              @check="(k, n, c) => emit('check', k, n, c)"
              @expand="(k, n, e) => emit('expand', k, n, e)"
            />
          </div>
        </li>
      </template>
    </ul>
  </div>
</template>
