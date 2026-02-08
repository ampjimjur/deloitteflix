import { LightningElement } from 'lwc';

export default class Omdb_searchbar extends LightningElement {
  //  guardo aquí lo que el usuario escribe
  query = '';

  //  actualizo el texto cuando el usuario teclea
  handleChange(event) {
    this.query = event.target.value;
  }

  //  valido para no buscar vacío
  get isDisabled() {
    return !this.query || !this.query.trim();
  }

  //  aviso al padre "quiero buscar" enviando el texto
  handleSearch() {
    const q = this.query.trim();

    this.dispatchEvent(
      new CustomEvent('search', {
        detail: { query: q }
      })
    );
  }

  //  limpio y aviso al padre para que resetee pantalla
  handleClear() {
    this.query = '';

    this.dispatchEvent(
      new CustomEvent('clear')
    );
  }
}