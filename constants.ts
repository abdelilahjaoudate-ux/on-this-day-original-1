import { DayData } from "./types";
import { January1Data } from "./data/January/1";
import { January2Data } from "./data/January/2";
import { January3Data } from "./data/January/3";
import { January4Data } from "./data/January/4";
import { January5Data } from "./data/January/5";
import { January6Data } from "./data/January/6";
import { January7Data } from "./data/January/7";
import { January8Data } from "./data/January/8";
import { January9Data } from "./data/January/9";
import { January10Data } from "./data/January/10";
import { January11Data } from "./data/January/11";
import { January12Data } from "./data/January/12";
import { January13Data } from "./data/January/13";
import { January14Data } from "./data/January/14";
import { January15Data } from "./data/January/15";
import { January16Data } from "./data/January/16";
import { January17Data } from "./data/January/17";
import { January18Data } from "./data/January/18";
import { January19Data } from "./data/January/19";
import { January20Data } from "./data/January/20";
import { January21Data } from "./data/January/21";
import { January22Data } from "./data/January/22";
import { January23Data } from "./data/January/23";
import { January24Data } from "./data/January/24";
import { January25Data } from "./data/January/25";
import { January26Data } from "./data/January/26";
import { January27Data } from "./data/January/27";
import { January28Data } from "./data/January/28";
import { January29Data } from "./data/January/29";
import { January30Data } from "./data/January/30";
import { January31Data } from "./data/January/31";
import { February1Data } from "./data/February/1";
import { February2Data } from "./data/February/2";
import { February3Data } from "./data/February/3";
import { February4Data } from "./data/February/4";
import { February5Data } from "./data/February/5";
import { February6Data } from "./data/February/6";
import { February7Data } from "./data/February/7";
import { February8Data } from "./data/February/8";
import { February9Data } from "./data/February/9";
import { February10Data } from "./data/February/10";
import { February11Data } from "./data/February/11";
import { February12Data } from "./data/February/12";
import { February13Data } from "./data/February/13";
import { February14Data } from "./data/February/14";
import { February15Data } from "./data/February/15";
import { February16Data } from "./data/February/16";
import { February17Data } from "./data/February/17";
import { February18Data } from "./data/February/18";
import { February19Data } from "./data/February/19";
import { February20Data } from "./data/February/20";
import { February21Data } from "./data/February/21";
import { February22Data } from "./data/February/22";
import { February23Data } from "./data/February/23";
import { February24Data } from "./data/February/24";
import { February25Data } from "./data/February/25";
import { February26Data } from "./data/February/26";
import { February27Data } from "./data/February/27";
import { February28Data } from "./data/February/28";
import { February29Data } from "./data/February/29";
import { August26Data } from "./data/August/26";
import { September1Data } from "./data/September/1";
import { September2Data } from "./data/September/2";
import { September3Data } from "./data/September/3";
import { September4Data } from "./data/September/4";
import { September5Data } from "./data/September/5";
import { September6Data } from "./data/September/6";
import { September7Data } from "./data/September/7";
import { September8Data } from "./data/September/8";
import { September9Data } from "./data/September/9";
import { September10Data } from "./data/September/10";
import { September11Data } from "./data/September/11";
import { September12Data } from "./data/September/12";
import { September13Data } from "./data/September/13";
import { September14Data } from "./data/September/14";
import { September15Data } from "./data/September/15";
import { September16Data } from "./data/September/16";
import { September17Data } from "./data/September/17";
import { September18Data } from "./data/September/18";
import { September19Data } from "./data/September/19";
import { September20Data } from "./data/September/20";
import { September21Data } from "./data/September/21";
import { September22Data } from "./data/September/22";
import { September23Data } from "./data/September/23";
import { September24Data } from "./data/September/24";
import { September25Data } from "./data/September/25";
import { September26Data } from "./data/September/26";
import { September27Data } from "./data/September/27";
import { September28Data } from "./data/September/28";
import { September29Data } from "./data/September/29";
import { September30Data } from "./data/September/30";
import { October24Data } from "./data/October/24";
import { December1Data } from "./data/December/1";
import { December2Data } from "./data/December/2";
import { December3Data } from "./data/December/3";
import { December4Data } from "./data/December/4";
import { December5Data } from "./data/December/5";
import { December6Data } from "./data/December/6";
import { December7Data } from "./data/December/7";
import { December8Data } from "./data/December/8";
import { December9Data } from "./data/December/9";
import { December10Data } from "./data/December/10";
import { December11Data } from "./data/December/11";
import { December12Data } from "./data/December/12";
import { December13Data } from "./data/December/13";
import { December14Data } from "./data/December/14";
import { December15Data } from "./data/December/15";
import { December16Data } from "./data/December/16";
import { December17Data } from "./data/December/17";
import { December18Data } from "./data/December/18";
import { December19Data } from "./data/December/19";
import { December20Data } from "./data/December/20";
import { December21Data } from "./data/December/21";
import { December22Data } from "./data/December/22";
import { December23Data } from "./data/December/23";
import { December24Data } from "./data/December/24";
import { December25Data } from "./data/December/25";
import { December26Data } from "./data/December/26";
import { December27Data } from "./data/December/27";
import { December28Data } from "./data/December/28";
import { December29Data } from "./data/December/29";
import { December30Data } from "./data/December/30";
import { December31Data } from "./data/December/31";
import {
  MONTHS,
  DAYS,
  YEARS_EXPLORER,
  FAMOUS_FIGURES_IMAGES,
  GLOBAL_IMAGE_CACHE,
  DEFAULT_HISTORY_DATA,
} from "./services/sharedConstants";

export {
  MONTHS,
  DAYS,
  YEARS_EXPLORER,
  FAMOUS_FIGURES_IMAGES,
  GLOBAL_IMAGE_CACHE,
  DEFAULT_HISTORY_DATA,
};

export const JANUARY_DATA: Record<string, DayData> = {
  "1": January1Data,
  "2": January2Data,
  "3": January3Data,
  "4": January4Data,
  "5": January5Data,
  "6": January6Data,
  "7": January7Data,
  "8": January8Data,
  "9": January9Data,
  "10": January10Data,
  "11": January11Data,
  "12": January12Data,
  "13": January13Data,
  "14": January14Data,
  "15": January15Data,
  "16": January16Data,
  "17": January17Data,
  "18": January18Data,
  "19": January19Data,
  "20": January20Data,
  "21": January21Data,
  "22": January22Data,
  "23": January23Data,
  "24": January24Data,
  "25": January25Data,
  "26": January26Data,
  "27": January27Data,
  "28": January28Data,
  "29": January29Data,
  "30": January30Data,
  "31": January31Data,
};

export const FEBRUARY_DATA: Record<string, DayData> = {
  "1": February1Data,
  "2": February2Data,
  "3": February3Data,
  "4": February4Data,
  "5": February5Data,
  "6": February6Data,
  "7": February7Data,
  "8": February8Data,
  "9": February9Data,
  "10": February10Data,
  "11": February11Data,
  "12": February12Data,
  "13": February13Data,
  "14": February14Data,
  "15": February15Data,
  "16": February16Data,
  "17": February17Data,
  "18": February18Data,
  "19": February19Data,
  "20": February20Data,
  "21": February21Data,
  "22": February22Data,
  "23": February23Data,
  "24": February24Data,
  "25": February25Data,
  "26": February26Data,
  "27": February27Data,
  "28": February28Data,
  "29": February29Data,
};

export const DECEMBER_DATA: Record<string, DayData> = {
  "1": December1Data,
  "2": December2Data,
  "3": December3Data,
  "4": December4Data,
  "5": December5Data,
  "6": December6Data,
  "7": December7Data,
  "8": December8Data,
  "9": December9Data,
  "10": December10Data,
  "11": December11Data,
  "12": December12Data,
  "13": December13Data,
  "14": December14Data,
  "15": December15Data,
  "16": December16Data,
  "17": December17Data,
  "18": December18Data,
  "19": December19Data,
  "20": December20Data,
  "21": December21Data,
  "22": December22Data,
  "23": December23Data,
  "24": December24Data,
  "25": December25Data,
  "26": December26Data,
  "27": December27Data,
  "28": December28Data,
  "29": December29Data,
  "30": December30Data,
  "31": December31Data,
};

export const AUGUST_DATA: Record<string, DayData> = {
  "26": August26Data,
};

export const SEPTEMBER_DATA: Record<string, DayData> = {
  "1": September1Data,
  "2": September2Data,
  "3": September3Data,
  "4": September4Data,
  "5": September5Data,
  "6": September6Data,
  "7": September7Data,
  "8": September8Data,
  "9": September9Data,
  "10": September10Data,
  "11": September11Data,
  "12": September12Data,
  "13": September13Data,
  "14": September14Data,
  "15": September15Data,
  "16": September16Data,
  "17": September17Data,
  "18": September18Data,
  "19": September19Data,
  "20": September20Data,
  "21": September21Data,
  "22": September22Data,
  "23": September23Data,
  "24": September24Data,
  "25": September25Data,
  "26": September26Data,
  "27": September27Data,
  "28": September28Data,
  "29": September29Data,
  "30": September30Data,
};

export const OCTOBER_DATA: Record<string, DayData> = {
  "24": October24Data,
};