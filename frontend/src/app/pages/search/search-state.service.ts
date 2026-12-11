import { Injectable } from "@angular/core";
import { StudySearchResponse, SearchFilters } from "../../study.model";

//provided in root so that it is a singleton and can be injected anywhere in the app
//this will hold the search results of the user
@Injectable({providedIn: 'root'})
export class SearchStateService {

    formValue: any | null = null; //holds the form value of the last search, used to populate the form when user navigates back to search page
    statuses: string[] | null = null; //ticked status checkboxes
    activeFilters: SearchFilters | null = null; //snapshot used for paging
    lastResponse: StudySearchResponse | null = null; //results on the screen

    pageIndex = 0; //holds the current page index of the last search
    tokenHistory: (string | null)[] = [null]; //holds the page tokens for the last search, tokenHistory[i] is the token for page i

    clear(): void {
        this.formValue = null;
        this.statuses = [];
        this.activeFilters = null;
        this.lastResponse = null;
        this.pageIndex = 0;
        this.tokenHistory = [null];
    }

}