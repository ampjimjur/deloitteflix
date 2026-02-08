public with sharing class OMDBContent {

    @AuraEnabled public String Title;
    @AuraEnabled public String Year;
    @AuraEnabled public String Rated;
    @AuraEnabled public String Released;
    @AuraEnabled public String Runtime;
    @AuraEnabled public String Genre;
    @AuraEnabled public String Director;
    @AuraEnabled public String Writer;
    @AuraEnabled public String Actors;
    @AuraEnabled public String Plot;
    @AuraEnabled public String Language;
    @AuraEnabled public String Country;
    @AuraEnabled public String Awards;
    @AuraEnabled public String Poster;
    @AuraEnabled public String imdbID;
    @AuraEnabled public String Type;
    @AuraEnabled public String Response;
    @AuraEnabled public String Error;
    @AuraEnabled public String Metascore;
    @AuraEnabled public String imdbRating;

    @AuraEnabled public List<Rating> Ratings;

    public class Rating {
        @AuraEnabled public String Source;
        @AuraEnabled public String Value;
    }

    // NO AuraEnabled aquí (esto es interno para Apex)
    public static OMDBContent parse(String json) {
        if (String.isBlank(json)) return null;
        try {
            return (OMDBContent) System.JSON.deserialize(json, OMDBContent.class);
        } catch (Exception e) {
            return null;
        }
    }

    // NO AuraEnabled aquí (esto es interno para Apex)
    public Deloitteflix_Content__c toRecord() {
        Deloitteflix_Content__c rec = new Deloitteflix_Content__c();

        rec.Name = this.Title;

        if (this.Type != null) {
            String t = this.Type.toLowerCase();
            if (t == 'movie') rec.Content_type__c = 'Movie';
            else if (t == 'series') rec.Content_type__c = 'Serie';
            else rec.Content_type__c = this.Type;
        }

        if (this.Genre != null) {
            rec.Category__c = this.Genre.replace(', ', ';');
        }

        rec.Director__c = this.Director;

        if (!String.isBlank(this.Runtime)) {
            String onlyNum = this.Runtime.replace(' min', '').trim();
            if (onlyNum.isNumeric()) rec.Duration__c = Integer.valueOf(onlyNum);
        }

        rec.Awards__c = this.Awards;
        rec.IMDBId__c = this.imdbID;

        //  campo de poster (déjalo exactamente como lo tengas en el objeto)
        rec.url_movie_poster__c = this.Poster;

        return rec;
    }
}