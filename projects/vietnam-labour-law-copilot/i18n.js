(function(){
"use strict";
const EN_VI={
"Over VND 100m":"Trên 100 triệu đồng",
"Over 60m to 100m":"Trên 60 đến 100 triệu đồng",
"Over 30m to 60m":"Trên 30 đến 60 triệu đồng",
"Over 10m to 30m":"Trên 10 đến 30 triệu đồng",
"Up to VND 10m":"Đến 10 triệu đồng",
"Official Gazette — Vietnamese legal text":"Công báo — văn bản pháp luật tiếng Việt",
"Law Library — Vietnamese legal text/reference":"Thư viện pháp luật — văn bản/tham chiếu tiếng Việt",
"Government legal database — Vietnamese original":"Cơ sở dữ liệu pháp luật Chính phủ — bản gốc tiếng Việt",
"Replaced from ":"Được thay thế từ ",
"amended by Law ":"được sửa đổi bởi Luật ",
"Effective from ":"Hiệu lực từ ",
"English titles and summaries are provided for reference. Linked legal documents are Vietnamese originals unless a link is explicitly identified as an English translation.":"Tiêu đề và tóm tắt tiếng Anh chỉ để tham khảo. Văn bản pháp luật được liên kết là bản gốc tiếng Việt, trừ khi ghi rõ là bản dịch tiếng Anh.",
"35 legal documents":"35 văn bản pháp luật",
"Search by act number or":"Tìm theo số hiệu hoặc tên văn bản",
"Vietnam Labour Law":"Pháp luật lao động Việt Nam",
"Legal Library":"Thư viện pháp luật",
"Payroll Impact Agent":"Công cụ đánh giá tác động tiền lương",
"PIT Calculator":"Tính thuế TNCN",
"Personal Income Tax":"Thuế thu nhập cá nhân",
"Social Insurance Calculator":"Tính bảo hiểm xã hội",
"Payroll Change":"Thay đổi tiền lương",
"Impact Agent":"Đánh giá tác động",
"Home":"Trang chủ",
"HR & PAYROLL REVIEW":"RÀ SOÁT NHÂN SỰ & TIỀN LƯƠNG",
"2026 TAX YEAR · RESIDENT EMPLOYEE":"NĂM TÍNH THUẾ 2026 · CÁ NHÂN CƯ TRÚ",
"VIETNAM · STANDARD VIETNAMESE EMPLOYEE":"VIỆT NAM · NGƯỜI LAO ĐỘNG VIỆT NAM",
"Estimate monthly take-home pay using the 2026 resident employment-income tax bands and family deductions.":"Ước tính lương thực nhận hằng tháng theo biểu thuế thu nhập từ tiền lương năm 2026 và các khoản giảm trừ gia cảnh.",
"Prepare a source-backed review pack for the 2027 regional minimum-wage change. Inputs are synthetic only. The agent will not change payroll or employee records.":"Tạo bộ hồ sơ rà soát có dẫn nguồn cho thay đổi lương tối thiểu vùng năm 2027. Dữ liệu nhập chỉ mang tính giả lập. Công cụ không chỉnh sửa bảng lương hoặc hồ sơ nhân viên.",
"Estimate employee and employer social insurance, health insurance and unemployment insurance contributions from a verified monthly contribution base.":"Ước tính mức đóng bảo hiểm xã hội, bảo hiểm y tế và bảo hiểm thất nghiệp của người lao động và người sử dụng lao động dựa trên mức lương tháng đã xác minh.",
"Scenario":"Kịch bản",
"Review date":"Ngày rà soát",
"Worksite region":"Vùng làm việc",
"Illustrative current monthly wage (VND)":"Mức lương tháng hiện tại (VND, giả lập)",
"Optional synthetic amount":"Số tiền giả lập (không bắt buộc)",
"Select the region only after confirming the actual employer worksite against the Decree 399/2026 appendix. Do not enter employee names or company data.":"Chỉ chọn vùng sau khi đối chiếu địa điểm làm việc thực tế với phụ lục Nghị định 399/2026. Không nhập tên nhân viên hoặc dữ liệu công ty.",
"Generate review pack":"Tạo bộ hồ sơ rà soát",
"Impact summary":"Tóm tắt tác động",
"HR & Payroll checklist":"Danh sách rà soát HR & Payroll",
"AI reviewer notes":"Ghi chú của AI",
"Official source records":"Văn bản nguồn chính thức",
"Human approval":"Phê duyệt của người rà soát",
"This is a draft review pack. HR/Payroll and the appropriate Legal/Finance reviewer must validate the source text, worksite region, affected population and test results. Nothing is approved or written to payroll.":"Đây là bộ hồ sơ dự thảo. HR/Payroll và người rà soát phù hợp thuộc Legal/Finance cần xác minh văn bản nguồn, vùng làm việc, nhóm nhân viên bị ảnh hưởng và kết quả kiểm thử. Chưa có nội dung nào được phê duyệt hoặc ghi vào bảng lương.",
"Reviewer":"Người rà soát",
"Reviewer name (optional for draft)":"Tên người rà soát (không bắt buộc với bản nháp)",
"Review status":"Trạng thái rà soát",
"Pending — not approved":"Đang chờ — chưa phê duyệt",
"Approved after independent review":"Đã phê duyệt sau khi rà soát độc lập",
"Rejected — action required":"Từ chối — cần xử lý",
"The approval selection is included only in the downloaded local review file; it is not recorded on a server.":"Lựa chọn phê duyệt chỉ được lưu trong tệp rà soát tải xuống trên thiết bị; không được ghi nhận trên máy chủ.",
"Download review pack (.json)":"Tải bộ hồ sơ rà soát (.json)",
"Gross monthly salary (VND)":"Lương gross hằng tháng (VND)",
"Monthly SI/HI/UI contribution base (VND)":"Mức lương tháng đóng BHXH/BHYT/BHTN (VND)",
"Number of registered dependants":"Số người phụ thuộc đã đăng ký",
"Other taxable monthly adjustments (VND)":"Khoản điều chỉnh chịu thuế khác hằng tháng (VND)",
"Assumptions: Vietnamese resident employee, full monthly tax period, standard employee insurance rates, and insured salary base independently checked for eligibility and statutory ceilings.":"Giả định: người lao động cư trú tại Việt Nam, đủ kỳ tính thuế tháng, áp dụng tỷ lệ bảo hiểm tiêu chuẩn; mức lương đóng bảo hiểm đã được kiểm tra độc lập về điều kiện và mức trần theo luật định.",
"Calculate estimate":"Tính ước tính",
"Estimated result":"Kết quả ước tính",
"Tax calculation":"Tính thuế",
"Progressive tax bands for 2026":"Biểu thuế lũy tiến năm 2026",
"Monthly taxable portion":"Phần thu nhập tính thuế tháng",
"Rate":"Thuế suất",
"Estimate only, not a tax filing or payroll instruction. Excludes non-resident withholding, tax treaty issues, tax ceilings, irregular income, exempt benefits, annual bonus reconciliation and special cases. Verify current law and personal facts before use.":"Chỉ mang tính ước tính, không phải tờ khai thuế hoặc chỉ dẫn xử lý bảng lương. Chưa bao gồm khấu trừ đối với cá nhân không cư trú, hiệp định thuế, mức trần, thu nhập không thường xuyên, phúc lợi miễn thuế, quyết toán thưởng năm và trường hợp đặc biệt. Cần kiểm tra quy định hiện hành và dữ liệu thực tế trước khi sử dụng.",
"Estimated net pay":"Lương thực nhận ước tính",
"Estimated monthly PIT":"Thuế TNCN tháng ước tính",
"Employee insurance (10.5%)":"Khoản bảo hiểm người lao động đóng (10,5%)",
"Employer contribution estimate":"Ước tính khoản người sử dụng lao động đóng",
"Gross + taxable adjustments":"Lương gross + khoản điều chỉnh chịu thuế",
"Employee SI/HI/UI (10.5% of entered base)":"BHXH/BHYT/BHTN người lao động đóng (10,5% mức lương đã nhập)",
"Personal deduction":"Giảm trừ bản thân",
"Dependants deduction":"Giảm trừ người phụ thuộc",
"Estimated taxable income":"Thu nhập tính thuế ước tính",
"Estimated PIT":"Thuế TNCN ước tính",
"Employer cost before other costs":"Chi phí người sử dụng lao động trước chi phí khác",
"The calculator uses 10.5% of the contribution base entered. It does not enforce statutory ceilings or test eligibility; verify the contribution base before use.":"Công cụ áp dụng tỷ lệ 10,5% trên mức lương đóng bảo hiểm đã nhập. Công cụ không tự áp dụng mức trần hoặc kiểm tra điều kiện tham gia; cần xác minh mức lương đóng trước khi sử dụng.",
"Monthly contribution salary base (VND)":"Mức lương tháng làm căn cứ đóng bảo hiểm (VND)",
"Enter the lawful contribution base after applying relevant caps and eligibility rules. Standard rates shown for Vietnamese employees; foreign employees and special categories are not modeled.":"Nhập mức lương đóng bảo hiểm hợp lệ sau khi áp dụng mức trần và điều kiện tham gia liên quan. Tỷ lệ hiển thị áp dụng cho người lao động Việt Nam; chưa mô phỏng lao động nước ngoài và nhóm đặc thù.",
"Calculate contributions":"Tính mức đóng",
"Contribution estimate":"Ước tính mức đóng",
"Breakdown":"Chi tiết mức đóng",
"Contribution":"Khoản đóng",
"Employee":"Người lao động",
"Employer":"Người sử dụng lao động",
"Social Insurance":"Bảo hiểm xã hội",
"Health Insurance":"Bảo hiểm y tế",
"Unemployment Insurance":"Bảo hiểm thất nghiệp",
"Employee contribution":"Người lao động đóng",
"Employer contribution":"Người sử dụng lao động đóng",
"Total contributions":"Tổng mức đóng",
"Employer cost (salary + employer contribution)":"Chi phí người sử dụng lao động (lương + khoản đóng)",
"Reference rates: employee social insurance 8%, health insurance 1.5%, unemployment insurance 1%; employer social insurance 17.5% (including 0.5% occupational accident/disease), health insurance 3%, unemployment insurance 1%. This is not a determination of eligibility, salary base, ceilings or reduced-rate approval.":"Tỷ lệ tham khảo: người lao động đóng BHXH 8%, BHYT 1,5%, BHTN 1%; người sử dụng lao động đóng BHXH 17,5% (bao gồm 0,5% bảo hiểm tai nạn lao động, bệnh nghề nghiệp), BHYT 3%, BHTN 1%. Kết quả không xác định điều kiện tham gia, mức lương đóng, mức trần hoặc phê duyệt mức đóng giảm.",
"Legal documents":"Văn bản pháp luật",
"Search by act number or content":"Tìm số hiệu hoặc nội dung",
"All instrument types":"Tất cả loại văn bản",
"Law":"Luật",
"Decree":"Nghị định",
"Circular":"Thông tư",
"Resolution":"Nghị quyết",
"Consolidated text":"Văn bản hợp nhất",
"Foundational instrument":"Văn bản nền",
"Show foundational instruments":"Hiện văn bản nền",
"From date":"Từ ngày",
"To date":"Đến ngày",
"Loading legal documents...":"Đang tải văn bản...",
"Searching legal documents...":"Đang tra cứu văn bản...",
"Ask":"Gửi câu hỏi",
"Ask about labour law, social insurance or personal income tax...":"Nhập câu hỏi về luật lao động, BHXH, PIT...",
"Details":"Chi tiết",
"Related:":"Liên quan:",
"Issue date unavailable":"Chưa rõ ngày ban hành",
"Effective":"Hiệu lực",
"Upcoming":"Sắp có hiệu lực",
"Expired":"Hết hiệu lực",
"Consolidated text / reference":"Văn bản hợp nhất / tham chiếu",
"Amended / requires verification":"Đã sửa đổi / cần đối chiếu",
"Status not verified":"Chưa xác minh tình trạng",
"In force as of selected date":"Còn hiệu lực theo ngày tra cứu",
"Effective date not verified":"Chưa xác minh ngày hiệu lực",
"Could not load the legal library.":"Không tải được thư viện văn bản.",
"Unable to search.":"Không thể tra cứu.",
"No answer available.":"Không có câu trả lời.",
"2026 RULES APPLY; 2027 RULE IS UPCOMING":"ÁP DỤNG QUY ĐỊNH NĂM 2026; QUY ĐỊNH NĂM 2027 CHƯA CÓ HIỆU LỰC",
"DRAFT_REQUIRES_HUMAN_REVIEW":"BẢN NHÁP — CẦN NGƯỜI RÀ SOÁT",
"Building review…":"Đang tạo bộ hồ sơ rà soát…",
"Could not generate pack":"Không thể tạo bộ hồ sơ",
"AI note not available. Deterministic comparison and checklist are shown; no AI conclusion was generated.":"Chưa có ghi chú AI. Hệ thống hiển thị phần so sánh và danh sách rà soát; chưa tạo kết luận AI.",
"AI Gateway authentication unavailable; deterministic comparison and checklist remain available.":"Không xác thực được AI Gateway; vẫn có thể sử dụng phần so sánh và danh sách rà soát.",
"Not provided":"Chưa cung cấp",
"Applicable instrument":"Văn bản áp dụng",
"Monthly minimum":"Mức tối thiểu tháng",
"Hourly minimum":"Mức tối thiểu giờ",
"Monthly increase":"Mức tăng tháng",
"Hourly increase":"Mức tăng giờ",
"Illustrative wage gap":"Chênh lệch lương giả lập",
"Consolidated PIT Law":"Luật Thuế TNCN hợp nhất",
"Official tax-band summary":"Tóm tắt biểu thuế chính thức",
"Vietnam Social Security — contribution rates":"BHXH Việt Nam — tỷ lệ đóng",
"Vietnam Social Security — contribution rates ↗":"BHXH Việt Nam — tỷ lệ đóng ↗",
"Consolidated PIT Law 112/VBHN-VPQH ↗":"Luật Thuế TNCN hợp nhất 112/VBHN-VPQH ↗",
"Official tax-band summary ↗":"Tóm tắt biểu thuế chính thức ↗",
"Payroll Change Impact Agent":"Công cụ đánh giá tác động thay đổi tiền lương",
"Confirm the employer's actual operating location against the official locality appendix to Decree 399/2026/NĐ-CP. Region selection is user-supplied, not inferred from a city name.":"Đối chiếu địa điểm hoạt động thực tế của doanh nghiệp với phụ lục địa bàn chính thức ban hành kèm Nghị định 399/2026/NĐ-CP. Vùng được chọn do người dùng cung cấp, không suy ra từ tên thành phố.",
"Identify the relevant wage basis and compare the correct monthly/hourly statutory floor with contracts, wage scales and collective agreements.":"Xác định căn cứ tính lương liên quan và đối chiếu mức tối thiểu tháng/giờ theo luật với hợp đồng, thang bảng lương và thỏa ước lao động tập thể.",
"Review labour contracts, collective agreements, wage scales and internal regulations; preserve any more favourable lawful terms unless the parties validly agree otherwise.":"Rà soát hợp đồng lao động, thỏa ước lao động tập thể, thang bảng lương và quy định nội bộ; giữ nguyên các điều khoản có lợi hơn theo luật trừ khi các bên có thỏa thuận hợp lệ khác.",
"Do not remove or reduce overtime, night-work, in-kind meal or other statutory pay benefits when implementing the new minimum wage. Confirm applicable premium rules in the full Decree.":"Không xóa bỏ hoặc giảm tiền làm thêm giờ, làm việc ban đêm, tiền ăn giữa ca bằng hiện vật hoặc các quyền lợi tiền lương theo luật khi áp dụng mức lương tối thiểu mới. Kiểm tra quy định phụ trội trong toàn văn Nghị định.",
"Determine employee-level impact separately using approved internal data outside this demo.":"Xác định tác động đến từng nhân viên riêng biệt bằng dữ liệu nội bộ đã được phê duyệt, ngoài phạm vi bản minh họa này.",
"Check daily, weekly, hourly and output-based wage conversion rules in the full signed Decree; this prototype does not calculate conversions.":"Kiểm tra quy tắc quy đổi lương ngày, tuần, giờ và sản phẩm trong toàn văn Nghị định đã ký; bản thử nghiệm này không tính các trường hợp quy đổi.",
"Assess related SI, HI, UI, overtime and benefit calculations separately where their bases may be affected; this tool does not calculate those amounts.":"Đánh giá riêng các khoản BHXH, BHYT, BHTN, tiền làm thêm giờ và phúc lợi có thể bị ảnh hưởng về căn cứ tính; công cụ này không tính các khoản đó.",
"Run synthetic payroll tests, reconcile results and record source version, effective date, reviewer and HR/Finance/Legal approval before any live change.":"Chạy kiểm thử bảng lương bằng dữ liệu giả lập, đối chiếu kết quả và ghi nhận phiên bản văn bản nguồn, ngày hiệu lực, người rà soát cùng phê duyệt của HR/Finance/Legal trước khi áp dụng thực tế.",
"Choose Region I, II, III or IV.":"Chọn Vùng I, II, III hoặc IV.",
"Calculator":"Công cụ tính",
"Calculators":"Công cụ tính",
"Legal documents":"Văn bản pháp luật",
"Search by act number or content":"Tìm số hiệu hoặc nội dung",
"All instrument types":"Tất cả loại văn bản",
"Loading legal documents...":"Đang tải văn bản...",
"Search":"Tìm kiếm",
"Ask":"Gửi",
"AI note not available. Deterministic comparison and checklist are shown; no AI conclusion was generated.":"Chưa có ghi chú AI. Hệ thống hiển thị phần so sánh và danh sách rà soát; chưa tạo kết luận AI.",
"Confirm the employer's operating location against the official locality appendix to Decree 399/2026/NĐ-CP.":"Đối chiếu địa điểm hoạt động của doanh nghiệp với phụ lục địa bàn chính thức ban hành kèm Nghị định 399/2026/NĐ-CP.",
"Compare the correct monthly/hourly wage basis with the statutory floor applicable to the worksite and effective date.":"So sánh mức lương tháng/giờ phù hợp với mức tối thiểu áp dụng tại địa điểm làm việc và ngày có hiệu lực.",
"Review contracts, collective agreements, wage scales and payroll parameters for potentially affected terms.":"Rà soát hợp đồng, thỏa ước lao động tập thể, thang bảng lương và thông số bảng lương có thể bị ảnh hưởng.",
"Check daily, weekly, hourly and output-based conversion rules in the full Decree; this MVP does not calculate conversions.":"Kiểm tra quy tắc quy đổi lương ngày, tuần, giờ và sản phẩm trong toàn văn Nghị định; phiên bản này chưa tính các trường hợp quy đổi.",
"Record source version, effective date, reviewer and approval before changing policies or payroll settings.":"Ghi nhận phiên bản văn bản nguồn, ngày hiệu lực, người rà soát và phê duyệt trước khi thay đổi chính sách hoặc thông số bảng lương.",
"Check worker category and compulsory-SI eligibility under Law 41/2024/QH15, Decree 158/2025/NĐ-CP and applicable amendments.":"Kiểm tra nhóm đối tượng và điều kiện tham gia BHXH bắt buộc theo Luật 41/2024/QH15, Nghị định 158/2025/NĐ-CP và các sửa đổi áp dụng.",
"Treat Law 53/2026/QH16 as upcoming before 1 March 2027; verify its signed text and implementing guidance for affected cases.":"Xem Luật 53/2026/QH16 là văn bản chưa có hiệu lực trước ngày 01-03-2027; kiểm tra bản đã ký và hướng dẫn thi hành cho các trường hợp liên quan.",
"Verify the contribution base, ceilings, rates, nationality and any reduced-rate eligibility before recalculation.":"Xác minh mức lương đóng, mức trần, tỷ lệ đóng, quốc tịch và điều kiện áp dụng mức đóng giảm trước khi tính lại.",
"Prepare synthetic tests for joiners, leavers and leave/sickness cases where relevant.":"Chuẩn bị dữ liệu kiểm thử giả lập cho trường hợp vào làm, nghỉ việc và nghỉ phép/ốm đau khi có liên quan.",
"Confirm tax period, residency, income category and payment date.":"Xác nhận kỳ tính thuế, tình trạng cư trú, loại thu nhập và ngày chi trả.",
"Review Law 109/2025/QH15 with Law 09/2026/QH16, Consolidated Text 112/VBHN-VPQH, Decree 253/2026/NĐ-CP and Circular 87/2026/TT-BTC.":"Rà soát Luật 109/2025/QH15 cùng Luật 09/2026/QH16, Văn bản hợp nhất 112/VBHN-VPQH, Nghị định 253/2026/NĐ-CP và Thông tư 87/2026/TT-BTC.",
"Validate deductions, taxable benefits, insurance deductions and withholding method against full official texts.":"Đối chiếu các khoản giảm trừ, phúc lợi chịu thuế, khoản bảo hiểm được trừ và phương pháp khấu trừ với toàn văn chính thức.",
"Run synthetic tests across income bands and dependant counts, then reconcile the payroll result.":"Chạy kiểm thử giả lập theo các bậc thu nhập và số người phụ thuộc, sau đó đối chiếu kết quả bảng lương.",
"Identify the exact legal instrument and provision; verify its effective date, amendment history, implementing guidance and current official text. Record unresolved gaps and obtain HR/Payroll or Legal review before applying any interpretation.":"Xác định chính xác văn bản và điều khoản; kiểm tra ngày hiệu lực, lịch sử sửa đổi, hướng dẫn thi hành và bản chính thức hiện hành. Ghi nhận điểm chưa rõ và đề nghị HR/Payroll hoặc Legal rà soát trước khi áp dụng cách hiểu.",
"Vietnam PIT Calculator":"Công cụ tính thuế TNCN Việt Nam",
"Social Insurance Contribution Calculator":"Công cụ tính mức đóng bảo hiểm xã hội",
"← Vietnam Labour Law Copilot":"← Cổng tra cứu pháp luật lao động Việt Nam",
"From date":"Từ ngày",
"To date":"Đến ngày",
"Government:":"Chính phủ:",
"Law Library:":"Thư viện pháp luật:",
"AI Gateway authentication is unavailable. The source register and draft verification checklist are shown below; no AI legal interpretation was generated.":"Không thể xác thực AI Gateway. Danh mục văn bản và danh sách kiểm tra dự thảo được hiển thị bên dưới; chưa tạo kết luận pháp lý bằng AI.",
"Full text has not been imported into the library; open the original source to verify provisions.":"Chưa nạp toàn văn trong thư viện; mở nguồn gốc để kiểm tra điều khoản.",
"Unable to build review pack.":"Không thể tạo bộ hồ sơ rà soát.",
"AI Gateway did not return a successful response (HTTP ":"AI Gateway trả về lỗi (HTTP ",
"Unable to process request. Please retry.":"Không thể xử lý yêu cầu. Vui lòng thử lại.",
"Enter a question of up to 2,000 characters.":"Nhập câu hỏi tối đa 2.000 ký tự.",
"AI provider returned an empty answer.":"Nhà cung cấp AI không trả về câu trả lời.",
"Unable to search.":"Không thể tra cứu."
};
const VI_EN=Object.create(null);
for(const [en,vi] of Object.entries(EN_VI)){const k=vi.trim().toLocaleLowerCase();if(!VI_EN[k])VI_EN[k]=en;}
const key=s=>String(s).trim().replace(/\s+/g," ").toLocaleLowerCase();
const rawText=new WeakMap(),rawAttr=new WeakMap();
let lang="vi",toggle;
function tr(value){
 const k=key(value);
 if(lang==="vi")return EN_VI[Object.keys(EN_VI).find(x=>key(x)===k)]||value;
 if(VI_EN[k])return VI_EN[k];
 return value;
}
function localizeText(node){
 if(!rawText.has(node))rawText.set(node,node.nodeValue);
 const original=rawText.get(node),trimmed=original.trim();
 if(!trimmed)return;
 const translated=tr(trimmed);
 if(translated!==trimmed){const start=original.match(/^\s*/)[0],end=original.match(/\s*$/)[0];node.nodeValue=start+translated+end;}
 else if(node.nodeValue!==original)node.nodeValue=original;
}
function localizeElement(el){
 for(const attr of ["placeholder","title","aria-label"]){
  if(!el.hasAttribute?.(attr))continue;
  let saved=rawAttr.get(el);if(!saved){saved={};rawAttr.set(el,saved);}
  if(!(attr in saved))saved[attr]=el.getAttribute(attr);
  el.setAttribute(attr,tr(saved[attr]));
 }
 if(el.childNodes)for(const n of el.childNodes){if(n.nodeType===3)localizeText(n);else if(n.nodeType===1)localizeElement(n);}
}
function apply(){
 document.documentElement.lang=lang;
 const title=document.querySelector("title");if(title){if(!rawAttr.has(title))rawAttr.set(title,{text:document.title});const saved=rawAttr.get(title);document.title=lang==="vi"?(EN_VI[Object.keys(EN_VI).find(x=>key(x)===key(saved.text))]||saved.text):(VI_EN[key(saved.text)]||saved.text);}
 localizeElement(document.body);
 if(toggle){toggle.textContent=lang==="vi"?"English":"Tiếng Việt";toggle.setAttribute("aria-label",lang==="vi"?"Switch to English":"Chuyển sang tiếng Việt");}
}
function setLang(next){lang=next==="en"?"en":"vi";try{localStorage.setItem("labour-law-language",lang);}catch(_){}apply();window.dispatchEvent(new CustomEvent("app:languagechange",{detail:{language:lang}}));}
try{const forced=new URLSearchParams(window.location.search).get("lang");lang=(forced==="en"||forced==="vi")?forced:(localStorage.getItem("labour-law-language")==="en"?"en":"vi");if(forced==="en"||forced==="vi")localStorage.setItem("labour-law-language",lang);}catch(_){}
window.t=tr;window.appLanguage=()=>lang;window.appCountLabel=n=>lang==="vi"?n+" văn bản":n+" legal documents";
function init(){
 const style=document.createElement("style");style.textContent=".lang-host{position:relative}.lang-toggle{border:1px solid #b9d8d3!important;border-radius:7px!important;padding:6px 11px!important;background:#fff!important;color:#254a4b!important;font:600 12px Arial,Helvetica,sans-serif!important;cursor:pointer;white-space:nowrap}.page-head .lang-toggle{position:absolute;right:0;top:4px}.shell>nav .lang-toggle{margin-left:10px;align-self:center}.lang-toggle:focus-visible{outline:2px solid #176f70;outline-offset:2px}@media(max-width:600px){.page-head .lang-toggle{top:0;right:0;padding:5px 8px!important;font-size:11px!important}.page-head h1{padding:0 75px}}";
 document.head.appendChild(style);
 const host=document.querySelector(".page-head")||document.querySelector("main.shell nav");
 if(host){host.classList.add("lang-host");toggle=document.createElement("button");toggle.type="button";toggle.className="lang-toggle";toggle.addEventListener("click",()=>setLang(lang==="vi"?"en":"vi"));host.appendChild(toggle);}
 apply();
 const observer=new MutationObserver(records=>{for(const record of records)for(const node of record.addedNodes){if(node.nodeType===3)localizeText(node);else if(node.nodeType===1)localizeElement(node);}});
 observer.observe(document.body,{childList:true,subtree:true});
 window.addEventListener("app:languagechange",apply);
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();