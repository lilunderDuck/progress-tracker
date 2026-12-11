import { ALL_PROGRESS_TYPE, Progress, PROGRESS_TYPE_REGISTRY } from "../api"
import { ISelectProps, Select, SelectItemComponentProps, Tag } from "."

type ProgressTagSelectProps = Partial<Omit<ISelectProps<Progress>, "ItemComponent$" | "ItemSelectedComponent$" | "allOptions$" | "popoverContentWidth$" | "multiple$">> & {
  getProgressText$?: (progress: Progress) => string | undefined
}

export function ProgressTagSelect(props: ProgressTagSelectProps) {
  const getProgressText = (progress: Progress) => {
    const override = props.getProgressText$?.(progress)
    if (override) return override
    return PROGRESS_TYPE_REGISTRY[progress].name$
  }

  const ItemComponent = (itemProps: SelectItemComponentProps<Progress>) => {
    const mapping = PROGRESS_TYPE_REGISTRY[itemProps.item$]
    const tagTextColor = itemProps.item$ === Progress.NOT_SPECIFIED ? "var(--text)" : undefined
    return (
      <Tag color$={mapping.color$} textColor$={tagTextColor}>
        {getProgressText(itemProps.item$)}
      </Tag>
    )
  }

  return (
    <Select 
      {...props}
      // {...retainer$.retain$(
      //   `category.${props.category$}.currentProgress`,
      //   initialData$?.category[props.category$]?.currentProgress
      // )}
      multiple$={false}
      allOptions$={ALL_PROGRESS_TYPE}
      popoverContentWidth$="60%"
      ItemComponent$={ItemComponent}
      ItemSelectedComponent$={ItemComponent}
    />
  )
}