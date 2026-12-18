export function Toast(msg, duration = 3000) {
    this.msg = msg;
    this.duration = duration;
    this.el = null;
}

Toast.prototype.hide = function () {
    if (!this.el) return;
    this.el.remove();
    this.el = null;
}

Toast.prototype.show = function () {
    this.el = document.createElement('div');
    this.el.className = 'toast';
    this.el.textContent = this.msg;

    document.body.appendChild(this.el);

    setTimeout(() => this.hide(), this.duration);
};