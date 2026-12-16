export class View {
  constructor(root, parem) {
    this.root = root;
    this.parem = parem;
  }

  async render() {
    throw new Error('render() must be implemented by the subclass');
  }

  destroy() {}

  showLoading() {
    const note = document.createElement('p');
    note.className = 'status';
    note.textContent = 'Loading...';
    this.root.replaceChildren(note);
  }

  showError(msg) {
    const note = document.createElement('p');
    note.classList('status', 'status--error');
    note.setAttribute('role', 'alert');
    note.textContent = `Something went wrong: ${msg}`;
    this.root.textContent.replaceChildren(note);
  }
}
