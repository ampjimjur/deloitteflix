import { LightningElement, track } from 'lwc';
import searchOMDB from '@salesforce/apex/OMDBContentService.searchOMDB';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';

export default class Omdb_parent extends LightningElement {
  @track results = [];
  selectedImdbId = null;

  async handleSearch(event) {
    const q = (event?.detail?.query || '').trim();
    if (!q) return;

    this.selectedImdbId = null;

    const res = await searchOMDB({ title: q });
    this.results = res?.Search || [];
  }

  handleClear() {
    this.results = [];
    this.selectedImdbId = null;
  }

handleSelect(event) {
  const d = event?.detail || {};
  this.selectedImdbId = (d.imdbId || d.imdbID || d.imdbID__c || d.imdb || '').trim() || null;

  // eslint-disable-next-line no-console
  console.log('[PARENT] detail =>', JSON.stringify(d));
  // eslint-disable-next-line no-console
  console.log('[PARENT] selectedImdbId =>', this.selectedImdbId);
}

}
