const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.main-nav');

menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Open menu' : 'Close menu');
  navigation.classList.toggle('open', !isOpen);
});

navigation.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navigation.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open menu');
  });
});

document.querySelector('.signup-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const emailInput = document.querySelector('#email');
  const message = document.querySelector('.form-message');
  if (!emailInput.checkValidity()) {
    emailInput.reportValidity();
    return;
  }
  message.textContent = `You’re on the list! We’ll be in touch at ${emailInput.value}.`;
  message.classList.add('success-message');
  emailInput.value = '';
});

document.querySelector('.add-task').addEventListener('click', () => {
  const taskName = window.prompt('What would you like to focus on?');
  if (!taskName?.trim()) return;
  const taskList = document.querySelector('.task-list');
  const row = document.createElement('div');
  row.className = 'task-row';
  const check = document.createElement('span');
  check.className = 'check';
  const content = document.createElement('div');
  const title = document.createElement('strong');
  title.textContent = taskName.trim();
  const subtitle = document.createElement('small');
  subtitle.textContent = 'Today · Just added';
  content.append(title, subtitle);
  const tag = document.createElement('span');
  tag.className = 'task-tag tag-sage';
  tag.textContent = 'NEW';
  row.append(check, content, tag);
  taskList.append(row);
});
