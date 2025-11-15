export const generateNarrative = (user, region) => {
  const narrative = [];
  const regionAvgIncome = region.averageIncome;

  narrative.push(`${user.name} (${user.age}세)`);
  narrative.push(`${user.address} 거주`);

  // 소득 및 에너지 부담
  if (user.income < regionAvgIncome * 0.5 && user.eviScore > 60) {
    narrative.push("소득: 지역 평균보다 현저히 낮음 (에너지 취약성 매우 높음)");
  } else if (user.income < regionAvgIncome * 0.8) {
    narrative.push("소득: 지역 평균보다 낮은 편 (에너지 비용 부담 가능성)");
  }

  // 주거 환경
  if (user.housingType === "옥탑" || user.housingType === "반지하" || user.insulationGrade >= 4) {
    narrative.push(`주거 환경: ${user.housingType} (단열 취약, 폭염/혹한 노출 위험 큼)`);
  }

  // 건강 및 사회적 상태
  const healthIssues = [];
  if (user.age > 65) healthIssues.push("고령");
  if (user.hasChronicDisease) healthIssues.push("만성질환");
  if (user.isDisabled) healthIssues.push("장애");

  if (healthIssues.length > 0) {
    narrative.push(`건강 상태: ${healthIssues.join(', ')} (건강 취약)`);
  }

  if (user.hasWelfareCenterAccessDifficulty || user.isDigitallyMarginalized) {
    narrative.push("사회적 지원: 복지센터 접근 어려움 / 디지털 정보 소외");
  }

  // 바우처 사용
  if (user.hasVoucher && user.voucherUtilizationRate < 0.3) {
    narrative.push("바우처 활용: 에너지 바우처 보유 (사용률 매우 낮음)");
  }

  // 요금 체납
  if (user.hasFinancialArrears || user.utilityBillDelinquency !== "없음") {
    narrative.push(`경제 상태: ${user.utilityBillDelinquency} 요금 체납 / 금융 연체`);
  }

  if (narrative.length <= 2) { // Only name and address were added
    narrative.push("특이사항: 현재 특별한 취약 징후는 보이지 않으나, 지속적인 관찰이 필요합니다.");
  }

  return narrative.join("\n");
};