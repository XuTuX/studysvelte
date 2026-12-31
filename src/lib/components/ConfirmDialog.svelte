<script>
  import { onMount } from 'svelte';
  import { Trash2, X } from 'lucide-svelte';

  let {
    title,
    description,
    confirmLabel = '삭제하기',
    cancelLabel = '취소',
    onConfirm = () => {},
    onCancel = () => {},
  } = $props();

  let dialog;
  let cancelButton;

  onMount(() => {
    if (dialog && !dialog.open) dialog.showModal();
    cancelButton?.focus();
  });

  function handleCancel(event) {
    event.preventDefault();
    onCancel();
  }
</script>

<dialog
  bind:this={dialog}
  class="confirm-dialog"
  aria-labelledby="confirm-title"
  aria-describedby="confirm-desc"
  oncancel={handleCancel}
>
  <div class="dialog-card">
    <button class="dialog-close" type="button" onclick={onCancel} aria-label="대화상자 닫기">
      <X size={18} strokeWidth={2.1} aria-hidden="true" />
    </button>

    <span class="dialog-icon" aria-hidden="true"><Trash2 size={22} strokeWidth={1.9} /></span>
    <h2 id="confirm-title">{title}</h2>
    <p id="confirm-desc">{description}</p>

    <div class="dialog-actions">
      <button class="btn btn-outline" type="button" bind:this={cancelButton} onclick={onCancel}>
        {cancelLabel}
      </button>
      <button class="btn btn-danger" type="button" onclick={onConfirm}>
        <Trash2 size={16} strokeWidth={2} aria-hidden="true" />
        {confirmLabel}
      </button>
    </div>
  </div>
</dialog>

<style>
  .confirm-dialog {
    width: min(450px, calc(100vw - 32px));
    max-width: none;
    margin: auto;
    padding: 0;
    overflow: hidden;
    border: 0;
    border-radius: 24px;
    background: var(--white);
    color: var(--ink);
    box-shadow: 0 32px 90px rgba(20, 19, 15, 0.32);
  }

  .confirm-dialog::backdrop {
    background: rgba(20, 19, 15, 0.58);
    backdrop-filter: blur(3px);
    -webkit-backdrop-filter: blur(3px);
  }

  .dialog-card {
    position: relative;
    padding: 28px 26px 24px;
  }

  .dialog-close {
    position: absolute;
    top: 14px;
    right: 14px;
    display: grid;
    place-items: center;
    width: 34px;
    height: 34px;
    border-radius: 10px;
    background: transparent;
    color: var(--muted);
    transition:
      background-color 0.18s ease,
      color 0.18s ease;
  }

  .dialog-close:hover {
    background: var(--paper);
    color: var(--ink);
  }

  .dialog-icon {
    display: grid;
    place-items: center;
    width: 46px;
    height: 46px;
    border-radius: 14px;
    background: var(--red-soft);
    color: var(--red);
  }

  .confirm-dialog h2 {
    margin-top: 17px;
    font-family: var(--font-serif);
    font-size: 27px;
    font-weight: 800;
    line-height: 1.35;
    letter-spacing: -0.045em;
    word-break: keep-all;
  }

  .confirm-dialog p {
    margin-top: 10px;
    color: var(--muted);
    font-size: 14px;
    line-height: 1.75;
  }

  .dialog-actions {
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 24px;
  }

  @media (max-width: 420px) {
    .dialog-card {
      padding: 24px 20px 20px;
    }

    .dialog-actions .btn {
      flex: 1 1 auto;
    }
  }
</style>
