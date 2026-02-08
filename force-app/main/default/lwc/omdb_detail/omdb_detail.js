import { LightningElement, api, wire } from 'lwc';
import getContentByImdbId from '@salesforce/apex/OMDBContentService.getContentByImdbId';
import saveToDatabase from '@salesforce/apex/OMDBContentService.saveToDatabase';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';

export default class Omdb_detail extends LightningElement {
  _imdbId;

  @api
  get imdbId() {
    return this._imdbId;
  }
  set imdbId(value) {
    this._imdbId = value;

    // log cuando cambia
    // eslint-disable-next-line no-console
    console.log('[DETAIL] imdbId cambiado =>', this._imdbId);
  }

  contentDetail = null;
  error = null;
  isLoading = false;
  isDownloading = false;

  @wire(getContentByImdbId, { imdbId: '$_imdbId' })
  wiredContent({ error, data }) {
    if (!this._imdbId) {
      this.contentDetail = null;
      this.error = null;
      this.isLoading = false;
      return;
    }

    // Loading: cuando aún no hay data ni error
    this.isLoading = !data && !error;

    if (data) {
      this.contentDetail = data;
      this.error = null;
      this.isLoading = false;
      // eslint-disable-next-line no-console
      console.log('[DETAIL] DATA =>', JSON.stringify(data));
    }

    if (error) {
      this.error = error;
      this.contentDetail = null;
      this.isLoading = false;
      // eslint-disable-next-line no-console
      console.error('[DETAIL] ERROR =>', JSON.stringify(error));
    }
  }

  get hasContent() {
    return !!this.contentDetail;
  }

  get errorMessage() {
    return this.error?.body?.message || this.error?.message || '';
  }

  get posterUrl() {
    return this.contentDetail?.Poster || '';
  }

  get hasPoster() {
    const p = this.posterUrl;
    return !!p && p !== 'N/A';
  }

  get title() {
    return this.contentDetail?.Title || '';
  }

  get type() {
    return this.contentDetail?.Type || '';
  }

  get year() {
    return this.contentDetail?.Year || '';
  }

  get rating() {
    return this.contentDetail?.imdbRating || '';
  }

  get plot() {
    return this.contentDetail?.Plot || '';
  }

  //  handleDownload completo, robusto, con logs y validación de imdbId
  async handleDownload() {
    const idToSave = this._imdbId;

    // eslint-disable-next-line no-console
    console.log('[DETAIL] Download clicked. imdbId =>', idToSave);

    if (!idToSave) {
      this.dispatchEvent(
        new ShowToastEvent({
          title: 'Error',
          message: 'No hay imdbID seleccionado.',
          variant: 'error'
        })
      );
      return;
    }

    this.isDownloading = true;

    try {
      //  el parámetro E "imdbId"
      const recordId = await saveToDatabase({ imdbId: idToSave });

      this.dispatchEvent(
        new ShowToastEvent({
          title: 'Guardado',
          message: `Guardado en Salesforce: ${recordId}`,
          variant: 'success'
        })
      );
    } catch (e) {
      // eslint-disable-next-line no-console
      console.error('[DETAIL] SAVE ERROR =>', JSON.stringify(e));

      this.dispatchEvent(
        new ShowToastEvent({
          title: 'Error',
          message: e?.body?.message || e?.message || 'Error desconocido',
          variant: 'error'
        })
      );
    } finally {
      this.isDownloading = false;
    }
  }
}
