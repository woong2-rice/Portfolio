// 플레이스토어 비공개 테스터 모집 (/testers)
// 앱을 추가하려면 아래 배열에 한 줄 넣으면 돼요.
// status 가 'released' 가 되면 1·2단계는 숨기고 스토어 링크만 보여 줘요.
export type TesterApp = {
  name: string;
  platform: string;
  status: "recruiting" | "released";
  groupUrl: string;
  testingUrl: string;
  storeUrl: string;
};

export const testerApps: TesterApp[] = [
  {
    name: "운세주막",
    platform: "Android",
    status: "recruiting",
    groupUrl: "https://groups.google.com/g/unsejumak",
    testingUrl: "https://play.google.com/apps/testing/com.unsejumak.pages",
    storeUrl: "https://play.google.com/store/apps/details?id=com.unsejumak.pages",
  },
];
