import * as enWords from "@/lib/wordlists/en";
import * as ptPTWords from "@/lib/wordlists/pt-PT";
import * as ptBRWords from "@/lib/wordlists/pt-BR";

export function getWordData(locale: string) {
    switch (locale) {
        case "pt-PT":
            return ptPTWords;
        case "pt-BR":
            return ptBRWords;
        default:
            return enWords;
    }
}