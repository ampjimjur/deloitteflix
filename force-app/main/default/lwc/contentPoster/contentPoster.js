import { LightningElement, api, wire } from 'lwc';
import getContentById from '@salesforce/apex/DeloitteFlixContentSelector.getContentById';

export default class ContentPoster extends LightningElement {
  @api recordId;
  content;

  @wire(getContentById, { contentId: '$recordId' })
  wiredContent({ data }) {
    if (data) {
      this.content = data;
      this.setPosterUrl();
    }
  }

  //  CAMBIO AQUÍ
  get hasPoster() {
    const url = this.content?.Movie_poster_URL__c;
    return !!url && url !== 'N/A';
  }

  get posterClass() {
    return this.hasPoster ? 'poster poster--withImage' : 'poster';
  }

  renderedCallback() {
    this.setPosterUrl();
  }

  setPosterUrl() {
    if (!this.hasPoster) return;

    //  CAMBIO AQUÍ
    const url = this.content.Movie_poster_URL__c;

    this.template.host.style.setProperty('--poster-url', `url("${url}")`);
  }
}