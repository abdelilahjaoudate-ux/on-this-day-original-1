import { DayData } from "./types";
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
import { January1Data } from "./data/January/1";
import { January2Data } from "./data/January/2";
import {
  MONTHS,
  DAYS,
  AVAILABLE_ARCHIVE_DAYS,
  AVAILABLE_MONTHS,
  getAvailableDaysForMonth,
  getOrderedAvailableDates,
  YEARS_EXPLORER,
  FAMOUS_FIGURES_IMAGES,
  GLOBAL_IMAGE_CACHE,
  DEFAULT_HISTORY_DATA,
} from "./services/sharedConstants";

export {
  MONTHS,
  DAYS,
  AVAILABLE_ARCHIVE_DAYS,
  AVAILABLE_MONTHS,
  getAvailableDaysForMonth,
  getOrderedAvailableDates,
  YEARS_EXPLORER,
  FAMOUS_FIGURES_IMAGES,
  GLOBAL_IMAGE_CACHE,
  DEFAULT_HISTORY_DATA,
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

export const JANUARY_DATA: Record<string, DayData> = {
  "1": January1Data,
  "2": January2Data,
};

export const ALL_MONTHS_DATA: Record<string, Record<string, DayData>> = {
  January: JANUARY_DATA,
  December: DECEMBER_DATA,
};