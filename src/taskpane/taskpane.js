/* global Office */

Office.onReady(function (info) {
  if (info.host === Office.HostType.Excel) {
    console.log("SIP Calculator add-in loaded in Excel");
  }
});
