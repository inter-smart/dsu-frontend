"use client"

import { Accordion as AccordionPrimitive } from "@base-ui/react/accordion"

import { cn } from "@/lib/utils"
import { ChevronDownIcon, ChevronUpIcon } from "lucide-react"

// base-ui expects an array of open item values; callers written in the Radix style pass a single
// string (or "" for none). undefined stays undefined so uncontrolled/controlled mode is unchanged.
const toValueArray = (value) => {
  if (value === undefined) return undefined;
  if (Array.isArray(value)) return value;
  return value === null || value === "" ? [] : [value];
};

// Radix-style `type` / `collapsible` props are translated here instead of leaking onto the DOM:
// type="multiple" -> base-ui `multiple`; base-ui single accordions are always collapsible.
function Accordion({
  className,
  type,
  collapsible: _collapsible, // eslint-disable-line @typescript-eslint/no-unused-vars -- Radix-only prop, dropped
  multiple,
  value,
  defaultValue,
  ...props
}) {
  return (
    <AccordionPrimitive.Root
      data-slot="accordion"
      className={cn("flex w-full flex-col", className)}
      multiple={multiple ?? type === "multiple"}
      value={toValueArray(value)}
      defaultValue={toValueArray(defaultValue)}
      {...props} />
  );
}

function AccordionItem({
  className,
  ...props
}) {
  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      className={cn("not-last:border-b", className)}
      {...props} />
  );
}

// headerAs: heading level of the wrapper (h3 by default); use "h2" when there is no section heading above the accordion.
function AccordionTrigger({
  className,
  children,
  headerAs: HeaderTag = "h3",
  ...props
}) {
  return (
    <AccordionPrimitive.Header className="flex" render={(headerProps) => <HeaderTag {...headerProps} />}>
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={cn(
          "group/accordion-trigger relative flex flex-1 items-start justify-between rounded-lg border border-transparent py-2.5 text-left text-sm font-medium transition-all outline-none hover:underline focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:after:border-ring aria-disabled:pointer-events-none aria-disabled:opacity-50 **:data-[slot=accordion-trigger-icon]:ml-auto **:data-[slot=accordion-trigger-icon]:size-4 **:data-[slot=accordion-trigger-icon]:text-muted-foreground",
          className
        )}
        {...props}>
        {children}
        <ChevronDownIcon
          data-slot="accordion-trigger-icon"
          className="pointer-events-none shrink-0 group-aria-expanded/accordion-trigger:hidden" />
        <ChevronUpIcon
          data-slot="accordion-trigger-icon"
          className="pointer-events-none hidden shrink-0 group-aria-expanded/accordion-trigger:inline" />
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  );
}

function AccordionContent({
  className,
  children,
  ...props
}) {
  return (
    <AccordionPrimitive.Panel
      data-slot="accordion-content"
      className="overflow-hidden text-sm data-open:animate-accordion-down data-closed:animate-accordion-up"
      {...props}>
      <div
        className={cn(
          "h-(--accordion-panel-height) pt-0 pb-2.5 data-ending-style:h-0 data-starting-style:h-0 [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground [&_p:not(:last-child)]:mb-4",
          className
        )}>
        {children}
      </div>
    </AccordionPrimitive.Panel>
  );
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent }
