export class View {
    constructor(root, parem) {
        this.root = root;
        this.parem = parem;
    }

    async render() {
        throw new Error('render() must be implemented by the subclass');
    }

    destroy() { }

    createStatus(text, isError = false) {
        const note = document.createElement('p');
        note.className = isError ? 'status status--error' : 'status';
        if (isError) note.setAttribute('role', 'alert');
        note.textContent = text;
        return note;
    }

    showLoading() {
        this.root.replaceChildren(this.createStatus('Loading...'));
    }

    showError(message) {
        this.root.replaceChildren(
            this.createStatus(`Something went wrong: ${message}`, true)
        );
    }
}
