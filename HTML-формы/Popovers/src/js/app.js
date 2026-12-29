const btn = document.querySelector('.btn');
const popover = document.querySelector('.popover-block');


btn.addEventListener('click', () => {
  if (popover.matches(':popover-open')) {
    popover.hidePopover();
    return;
  }

  popover.showPopover();

  const btnRect = btn.getBoundingClientRect();
  const popoverRect = popover.getBoundingClientRect();
  const gap = 8;

  const left = btnRect.left + (btnRect.width - popoverRect.width) / 2;
  const top = btnRect.top - popoverRect.height - gap;

  popover.style.left = `${left}px`;
  popover.style.top = `${top}px`;
});