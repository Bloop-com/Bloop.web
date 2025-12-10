/**
 * Centralized UI Component Exports
 * 
 * All UI components are exported from this file for:
 * - Clean imports: `import { Button, Icon } from '@/components/ui'`
 * - Tree-shakeable: Only imported components are bundled
 * - Single source of truth for component exports
 * 
 * @example
 * ```tsx
 * import { Button, Icon, FAB, SegmentedButton } from '@/components/ui'
 * 
 * function MyComponent() {
 *   return (
 *     <Button variant="filled">
 *       <Icon name="add" />
 *       Create
 *     </Button>
 *   )
 * }
 * ```
 */

// ============================================================================
// Components
// ============================================================================

export { Button } from "./button/button";
export type { ButtonProps } from "./button/button";

export { Icon } from "./icon/icon";

export { IconButton } from "./icon-button/icon-button";
export type { IconButtonProps } from "./icon-button/icon-button";

export { FAB, FABContainer } from "./fab";
export type { FABProps, FABContainerProps } from "./fab";

export { SegmentedButton } from "./segmented-button/segmented-button";

export { Skeleton, SkeletonGroup } from "./skeleton";
