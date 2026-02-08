import { LightningElement, api } from 'lwc';

export default class Omdb_table extends LightningElement {
  @api rows = [];

  get hasRows() {
    return this.rows && this.rows.length > 0;
  }

  onDetailClick(event) {
    const imdbId = event.currentTarget.dataset.id;

    console.log('[TABLE] click imdbId =>', imdbId);

   this.dispatchEvent(new CustomEvent('select', { detail: { imdbId: 'tt0133093' } }));

  }
}
