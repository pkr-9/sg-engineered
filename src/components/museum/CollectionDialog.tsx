import { useRef, type ReactNode } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";

type CollectionDialogProps = {
  triggerClass: string;
  trigger: ReactNode;
  title: string;
  description: string;
  logo?: ReactNode;
  children: ReactNode;
};

export function CollectionDialog({
  triggerClass, trigger, title, description, logo, children,
}: CollectionDialogProps) {
  const opener = useRef<HTMLButtonElement>(null);

  return (
    <Dialog.Root>
      <Dialog.Trigger className={triggerClass} ref={opener}>{trigger}</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="collection-shade" />
        <Dialog.Content
          className={logo ? "collection-panel company-panel" : "collection-panel"}
          aria-modal="true"
          onCloseAutoFocus={event => {
            // Keep the page or the filtered directory at its exact scroll offset.
            event.preventDefault();
            opener.current?.focus({ preventScroll: true });
          }}
        >
          <header className="collection-panel-heading">
            {logo}
            <div>
              <Dialog.Title>{title}</Dialog.Title>
              <Dialog.Description>{description}</Dialog.Description>
            </div>
            <Dialog.Close className="collection-close" aria-label={`Close ${title}`}>
              <X aria-hidden />
            </Dialog.Close>
          </header>
          {children}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
