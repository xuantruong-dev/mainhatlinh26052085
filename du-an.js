/* Nội dung trình bày trên trang. Không cần máy chủ hay thư viện ngoài.
   Mỗi bài có một mảng ảnh theo thứ tự xem. Tên tệp tính từ thư mục assets/bai-N.
   Để thay ảnh, sửa tên tệp và chú thích ở cuối tệp này, hoặc thay ảnh cùng tên. */
'use strict';

// Tạo liên kết học thuật, bảng có nhãn cột trên cả màn hình nhỏ.
const source = (url, title) => `<a href="${url}" target="_blank" rel="noopener noreferrer">${title}</a>`;
function comparison(headings, rows) {
  const heading = headings.map(label => `<th scope="col">${label}</th>`).join('');
  const body = rows.map(row => '<tr>' + row.map((value, i) =>
    `<td data-label="${headings[i]}">${/^[ABC] · \d+\/10$/.test(value) ? '<span class="rating grade-'+value[0]+'">'+value+'</span>' : value}</td>`).join('') + '</tr>').join('');
  return `<div class="data"><table><thead><tr>${heading}</tr></thead><tbody>${body}</tbody></table></div>`;
}

// Nội dung các bài được biên tập từ hai tệp PDF và năm tệp Word.
const projects = [
{
    id:1, color:'blue', icon:'folder',
    short:'Quản lý tệp và thư mục',
    preview:'Tạo, đổi tên và di chuyển tệp ghi chú trên iPad với iCloud Drive.',
    title:'Thao tác cơ bản với tệp tin và thư mục',
    chapter:'Máy tính và các thiết bị ngoại vi', task:'Bài tập 1 · Mục 1.4',
    summary:'Em tạo một tệp ghi chú trên iPad và theo dõi vị trí của tệp qua chín bước. Sau khi chuyển tệp vào thư mục con, em thử xóa tệp rồi tìm lại trong mục Đã xóa gần đây.',
    goals:[
      'Tạo thư mục thực hành và đặt tên để nhận ra tệp ghi chú.',
      'Phân biệt thao tác sao chép với di chuyển bằng cách kiểm tra thư mục đích.',
      'Tìm hai lựa chọn khôi phục và xóa vĩnh viễn.'
    ],
    tools:['Tệp trên iPad','iCloud Drive'],
    steps:[
      'Em mở ứng dụng <strong>Tệp</strong> và tạo thư mục <strong>ThucHanh_Mai Nhật Linh</strong> trên iCloud Drive.',
      'Em tạo một văn bản trống rồi đổi tên thành <strong>GhiChuQuanTrong</strong>.',
      'Trong thư mục thực hành, em tạo thư mục con <strong>TaiLieu</strong>.',
      'Em mở trình đơn của tệp để chọn cách sao chép hoặc di chuyển, rồi vào TaiLieu để kiểm tra tệp vừa chuyển.',
      'Em đưa tệp vào thùng rác, kiểm tra thư mục trống rồi mở <strong>Đã xóa gần đây</strong> để xem các lựa chọn xử lý tệp.'
    ],
    body:`<h4>Tệp ghi chú nằm ở đâu?</h4>
      <div class="panel"><p>iCloud Drive → ThucHanh_Mai Nhật Linh → TaiLieu → <strong>GhiChuQuanTrong</strong></p></div>
      <p>Em đặt tên thư mục ngoài theo bài thực hành và họ tên của mình. Bên trong, tên TaiLieu cho biết nơi lưu tài liệu, còn GhiChuQuanTrong gợi nội dung của tệp. Em viết hoa chữ đầu mỗi từ để dễ đọc hai tên viết liền.</p>
      <h4>Đối chiếu vị trí của tệp qua từng ảnh</h4>
      <ul>
        <li>Ở ảnh 5, tệp ghi chú nằm cạnh thư mục TaiLieu. Thư mục này còn trống.</li>
        <li>Ở ảnh 7, khi mở TaiLieu, em thấy GhiChuQuanTrong có dung lượng 4 KB.</li>
        <li>Ở ảnh 8, TaiLieu đã trống. Ảnh 9 cho thấy tệp trong mục Đã xóa gần đây với hai lựa chọn <strong>Xóa bây giờ</strong> và <strong>Khôi phục</strong>.</li>
      </ul>`,
    product:'Chín ảnh chụp trên iPad ghi lại quá trình từ lúc mở ứng dụng Tệp đến khi xem các lựa chọn sau khi xóa.',
    analysis:'Cả sao chép và di chuyển đều có thể khiến tệp xuất hiện trong TaiLieu. Để phân biệt hai thao tác, em cần kiểm tra thêm xem thư mục ban đầu còn giữ tệp hay không.',
    strength:'Em theo dõi được cùng một tệp qua tên, dung lượng và vị trí hiển thị.',
    limit:'Ảnh chụp có cảnh báo iCloud gần đầy nên em chưa thể xác nhận tệp đã đồng bộ.',
    lesson:'Trước khi xóa, em cần mở thư mục đích và kiểm tra lại tệp muốn giữ.',
    integrity:'Ảnh cuối ghi lại hai lựa chọn xử lý tệp. Em chưa có ảnh xác nhận đã xóa vĩnh viễn hay khôi phục tệp.',
    exhibit:'Cấu trúc thư mục trên iPad', caption:'Từ lúc tạo tệp đến khi mở mục Đã xóa gần đây.', cover:4, samples:[6], rows:[2,2,2,1,2]
  },
  {
    id:2, color:'pink', icon:'search',
    short:'Tìm kiếm và đánh giá thông tin học thuật',
    preview:'Đối chiếu 15 nguồn về hiệu quả và rủi ro khi ngân hàng Việt Nam chuyển đổi số.',
    title:'Tìm kiếm và đánh giá thông tin học thuật',
    chapter:'Khai thác dữ liệu và thông tin', task:'Bài tập 2 · Mục 2.4',
    summary:'Em tìm hiểu mối liên hệ giữa chuyển đổi số, hiệu quả sử dụng nguồn lực và rủi ro tài chính của ngân hàng thương mại Việt Nam. Từ bảng 10 mục ban đầu, em mở rộng việc tìm kiếm và chọn 15 tài liệu cho báo cáo.',
    goals:[
      'Tìm nghiên cứu bằng tiếng Việt và tiếng Anh về chuyển đổi số trong ngân hàng Việt Nam.',
      'Đánh giá từng nguồn theo năm tiêu chí và nêu rõ giới hạn khi sử dụng.',
      'Đối chiếu mẫu nghiên cứu và cách đo trước khi so sánh các kết quả.'
    ],
    tools:['Google','Google Scholar','IDEAS/RePEc','VJOL','SpringerLink','Thư viện UEH'],
    steps:[
      'Em tìm <strong>“fintech trong ngân hàng”</strong> trên Google và <strong>“Fintech ngân hàng Việt Nam”</strong> trên Google Scholar để nhận diện các bài viết cùng chủ đề.',
      'Trên IDEAS/RePEc, em tìm <strong>“bank risk-taking”</strong> và <strong>“bank efficiency”</strong> kèm <strong>“Vietnam”</strong> để đi sâu vào rủi ro và hiệu quả hoạt động.',
      'Trên VJOL, em dùng hai cụm <strong>“đầu tư công nghệ thông tin”</strong> và <strong>“hiệu quả ngân hàng”</strong> để tìm các nghiên cứu tiếng Việt.',
      'Em đối chiếu bài báo với trang tạp chí, tra sách trên SpringerLink và bổ sung tài liệu từ UEH, World Bank, Ủy ban Basel và Ngân hàng Nhà nước.',
      'Em loại nội dung quảng bá, câu trả lời tự động và bản trùng nhan đề hoặc DOI. Trong 15 tài liệu giữ lại, có 8 bài báo định lượng.'
    ],
    body:`<h4>Em đánh giá nguồn như thế nào?</h4>
      <p>Em chọn tài liệu công bố từ năm 2018 đến ngày 26/12/2026. Các nghiên cứu định lượng ở cấp ngân hàng dùng dữ liệu trong giai đoạn 2008–2024.</p>
      <p>Em chấm từ 0 đến 2 điểm cho từng tiêu chí gồm chuyên môn tác giả, nơi công bố, phương pháp, khả năng truy nguyên trích dẫn và tính cập nhật. Để xét độ mới, em dùng năm cuối của dữ liệu hoặc năm xuất bản nếu tài liệu không có kỳ quan sát.</p>
      <ul>
        <li><strong>Hạng A · 9–10 điểm</strong> gồm 8 nguồn rất đáng tin cậy.</li>
        <li><strong>Hạng B · 7–8 điểm</strong> gồm 6 nguồn cần nêu điều kiện khi sử dụng.</li>
        <li><strong>Hạng C · 5–6 điểm</strong> gồm 1 nguồn chỉ dùng để tham khảo.</li>
      </ul>
      <p>Em loại nguồn dưới 5 điểm. Với bài của Dương Tấn Khoa, ảnh Google Scholar ghi năm 2019. Em dùng năm 2018 theo trang lưu chiểu của kỷ yếu UEH.</p>
      <h4>15 nguồn trong báo cáo chuyển đổi số ngân hàng</h4>
      ${comparison(
        ['Nguồn thông tin','Tác giả / Tổ chức','Năm','Xếp hạng','Lý do chọn','Hạn chế'],
        [
          [source('https://doi.org/10.1016/j.joitmc.2024.100260','Số hóa và mức chấp nhận rủi ro'),'Hoque và cộng sự','2024','A · 10/10','So ba cách hồi quy trên 26 ngân hàng.','Tỷ lệ cho vay trên tiền gửi chưa phản ánh lượng tài sản dễ bán.'],
          [source('https://doi.org/10.59276/JELB.2025.06.2931','Chuyển đổi số và rủi ro tài chính'),'Bùi và Phạm','2025','A · 10/10','Tách ba loại rủi ro với 308 quan sát tại 22 ngân hàng.','Tần suất nhắc đến số hóa có thể cao hơn mức triển khai thực tế.'],
          [source('https://doi.org/10.3390/jrfm15010021','Chuyển đổi số và hiệu quả hoạt động'),'Do và cộng sự','2022','A · 9/10','Dùng báo cáo đã kiểm toán của 13 ngân hàng.','Mẫu chỉ gồm các ngân hàng tiên phong.'],
          [source('https://doi.org/10.21315/aamjaf2025.21.2.2','Số hóa và hiệu quả ngân hàng'),'Le và cộng sự','2025','A · 9/10','Kiểm tra quan hệ phi tuyến ở 27 ngân hàng.','Dữ liệu dừng ở 2019, chưa xác định được điểm đổi chiều.'],
          [source('https://doi.org/10.59276/TCKHDT.2023.1.2.2441','Năng lực cạnh tranh của ngân hàng'),'Nguyễn','2023','A · 9/10','So chỉ số ICT và chỉ số Lerner ở 20 ngân hàng.','Quyền định giá chưa cho biết khách hàng có được giảm phí.'],
          [source('https://doi.org/10.63065/ajeb.vn.2026.240.136398','Đầu tư công nghệ và cơ cấu doanh thu'),'Vương và cộng sự','2026','B · 8/10','Bổ sung dữ liệu của 22 ngân hàng đến năm 2024.','Bản tóm tắt thiếu bảng hệ số để đối chiếu.'],
          [source('https://doi.org/10.52111/qnjs.2025.19207','Rủi ro và vai trò của sở hữu nhà nước'),'Trần và Nguyễn','2025','B · 7/10','Xét vai trò điều tiết của sở hữu nhà nước.','Tóm tắt nêu 27 ngân hàng, bảng 3 còn 26 nhóm.'],
          [source('https://doi.org/10.48529/qhvz-2f09','Global Findex Việt Nam 2024'),'World Bank','2025','A · 10/10','Có 1.000 quan sát hợp lệ về thanh toán số.','Số người thanh toán chưa cho biết số giao dịch.'],
          [source('https://www.bis.org/publications/digitalisation-finance','Số hóa tài chính'),'Ủy ban Basel','2024','A · 10/10','Phân tích rủi ro khi phụ thuộc nhà cung cấp công nghệ.','Thiếu ước lượng tổn thất riêng cho Việt Nam.'],
          [source('https://thuvienphapluat.vn/van-ban/tien-te-ngan-hang/Quyet-dinh-810-QD-NHNN-2021-phe-duyet-Ke-hoach-Chuyen-doi-so-nganh-Ngan-hang-den-2025-474917.aspx','Quyết định 810/QĐ-NHNN'),'Ngân hàng Nhà nước Việt Nam','2021','A · 9/10','Xác định chỉ tiêu giao dịch qua kênh số.','Cần số liệu thực hiện để đánh giá kết quả.'],
          [source('https://doi.org/10.1007/978-3-031-71422-1','Ngân hàng hiện đại và số hóa'),'Shpachuk và Trinh','2024','B · 8/10','Khung quản trị trong chương 3 giúp phân loại rủi ro.','Em chỉ đọc được bản xem trước.'],
          [source('https://doi.org/10.3934/DSFE.2021005','Ý định dùng dịch vụ ngân hàng và Fintech'),'Hoang và cộng sự','2021','B · 8/10','Khảo sát thái độ và ý định trên 234 phiếu hợp lệ.','Số nữ và nam cộng thành 235 nên em không dùng tỷ lệ giới tính.'],
          [source('https://thitruongtaichinhtiente.vn/fintech-va-xu-huong-hop-tac-voi-he-thong-ngan-hang-thuong-mai-tai-viet-nam-33443.html','Hợp tác giữa Fintech và ngân hàng'),'Vũ và Lại','2021','B · 7/10','Có ví dụ Vietcombank liên kết với M-Service.','Tỷ lệ 72% tính trên các công ty Fintech năm 2019.'],
          [source('https://sob.ueh.edu.vn/wp-content/uploads/2018/11/11.-DUONG-TAN-KHOA.pdf','Fintech trong lĩnh vực ngân hàng tại Việt Nam'),'Dương Tấn Khoa','2018','B · 7/10','Phân tích rủi ro của từng loại dịch vụ Fintech.','Thiếu dữ liệu về tần suất tổn thất.'],
          [source('https://digital.lib.ueh.edu.vn/handle/UEH/74921','Fintech và các ngân hàng truyền thống'),'Hồ','2025','C · 5/10','Gợi ý hướng tìm hiểu hiệu quả tài chính của 20 ngân hàng.','Em chỉ đọc được hồ sơ và tóm tắt đề án.']
        ]
      )}
      <h4>Có thể suy rộng từ các ngân hàng tiên phong?</h4>
      <p>Do và cộng sự thấy tỷ lệ đầu tư công nghệ cao hơn đi cùng hiệu quả kỹ thuật cao hơn ở 13 ngân hàng tiên phong. Với mẫu 27 ngân hàng, Le và cộng sự lại thấy hiệu quả ban đầu giảm rồi mới tăng khi tỷ lệ chi cho số hóa tăng.</p>
      <p>Cả hai mẫu đều kết thúc năm 2019 nhưng cách chọn ngân hàng và dạng mô hình khác nhau. Em chưa có căn cứ đề xuất một mức chi chung cho toàn ngành.</p>
      <h4>Vì sao 60,9% và 70% chưa thể so trực tiếp?</h4>
      <div class="panel">
        <p><strong>60,9%</strong> là tỷ lệ chưa áp dụng trọng số trong khảo sát năm 2024 của World Bank. Có 609 trong 1.000 người cho biết đã thực hiện hoặc nhận thanh toán số.</p>
        <p><strong>Ít nhất 70%</strong> là mục tiêu năm 2025 của Ngân hàng Nhà nước về tỷ lệ giao dịch của khách hàng qua kênh số. Một bên đếm người, một bên đếm giao dịch, nên em không thể lấy hiệu hai tỷ lệ để tính khoảng cách tới mục tiêu.</p>
      </div>`,
    product:'Tệp PDF gốc có bảng 10 mục và hai ảnh tìm kiếm trên Google, Google Scholar. Bảng 15 nguồn phía trên tóm lược báo cáo Word.',
    analysis:'Hoque và cộng sự đo thanh khoản bằng tỷ lệ cho vay trên tiền gửi, còn Bùi và Phạm xét tỷ trọng tài sản thanh khoản. Một ngân hàng có thể giữ nguyên tỷ lệ đầu tiên trong lúc chuyển tiền mặt sang tài sản khó bán hơn.',
    strength:'Em đối chiếu cách chọn mẫu và thước đo để giải thích vì sao các nghiên cứu có kết quả khác nhau.',
    limit:'Mối liên hệ giữa số hóa và tỷ lệ nợ xấu thấp hơn chưa đủ để kết luận về quan hệ nhân quả.',
    lesson:'Trước khi so hai tỷ lệ, em kiểm tra mẫu số, kỳ quan sát và đơn vị được đếm.',
    integrity:'Em ghi rõ tài liệu nào chỉ đọc được bản tóm tắt hoặc bản xem trước để người đọc biết phạm vi em đã kiểm tra.',
    exhibit:'Tìm kiếm tài liệu học thuật', caption:'So sánh Google, Google Scholar và bảng chọn nguồn.', cover:2, layout:'tall', samples:[1], rows:[1,2]
  },
{
    id:3, color:'purple', icon:'chat',
    short:'Viết prompt hiệu quả',
    preview:'Thử chín cách hỏi AI khi học Kinh tế vi mô, từ tóm tắt bài đọc đến tự chấm bài.',
    title:'Thử nghiệm 9 prompt khi học Kinh tế vi mô',
    chapter:'Tổng quan về trí tuệ nhân tạo', task:'Bài tập 2 · Mục 3.4',
    summary:'Một ban nhạc đã bán hết 15.000 vé. Từ câu hỏi liệu giảm giá còn giúp tăng doanh thu, em thử chín cách hỏi AI để đọc tài liệu, hiểu công thức và tự ôn tập.',
    goals:[
      'Xem bản tóm tắt nào giữ được điều kiện áp dụng của từng quy tắc định giá.',
      'Phân biệt lỗi chọn mẫu số với lỗi lập luận khi tính doanh thu.',
      'Tìm cách ra đề để em có thể tự làm và tự chấm.'
    ],
    tools:['Codex trong ChatGPT','Giáo trình OpenStax'],
    steps:[
      'Ngày 26/12/2026, em chia thử nghiệm thành ba nhóm. Trong mỗi nhóm, em giữ nguyên bài đọc, dữ kiện hoặc chủ đề.',
      'Em viết ba phiên bản cho mỗi tác vụ. Bản cơ bản nêu nhiệm vụ, bản cải tiến quy định đầu ra, bản nâng cao thêm vai trò, ví dụ và yêu cầu kiểm tra.',
      'Em chạy từng prompt trong một phiên riêng, yêu cầu trả lời bằng tiếng Việt trong tối đa 180 từ và lưu phản hồi đầu tiên.',
      'Em đối chiếu năm ý trong bài đọc, tính lại doanh thu và kiểm tra đáp án của từng bộ câu hỏi.'
    ],
    body:`<h4>A · Tóm tắt thế nào để giữ được điều kiện áp dụng?</h4>
      <p>Em viết lại ví dụ bán vé bằng tiếng Việt rồi kiểm tra năm ý gồm ba quy tắc định giá theo loại cầu, giới hạn 15.000 chỗ và chi phí thuê địa điểm lớn hơn.</p>
      ${comparison(['Bản','Yêu cầu','Kết quả đối chiếu'],[
        ['A1 · Cơ bản','Tóm tắt bài đọc.','102 từ, đủ 5/5 ý. Em chọn bản này khi cân nhắc đổi địa điểm.'],
        ['A2 · Cải tiến','Nêu ba ý về giá và doanh thu trong tối đa 65 từ.','53 từ, giữ 3/5 ý. Cả ba ý đều dành cho quy tắc định giá.'],
        ['A3 · Nâng cao','Đóng vai biên tập viên, dành thêm một dòng cho giới hạn thực tế.','46 từ, giữ 4/5 ý. Bản này nêu đủ 15.000 chỗ nhưng bỏ chi phí thuê nơi lớn hơn.']
      ])}
      <p>Em chọn A3 để ôn nhanh. Khi đã bán hết vé, ban nhạc không thể bán thêm bằng cách hạ giá vé ở cùng địa điểm.</p>
      <h4>B · Vì sao hai mức thay đổi 25% không triệt tiêu nhau?</h4>
      <p>Giá vé tăng từ 40.000 lên 50.000 đồng, lượng vé bán ra giảm từ 120 xuống 90. Các yếu tố khác giữ nguyên.</p>
      ${comparison(['Bản','Prompt trước dữ kiện','Phản hồi của Codex'],[
        ['B1 · Cơ bản','Giải thích độ co giãn của cầu theo giá qua ví dụ sau.','Tự chọn phương pháp trung điểm, giải thích dấu âm của E ≈ −1,29 và tính đúng mức giảm doanh thu 300.000 đồng.'],
        ['B2 · Cải tiến','Giải thích cho sinh viên năm nhất. Dùng phương pháp trung điểm, ghi hai tỷ lệ phần trăm, tính độ co giãn theo trị tuyệt đối rồi phân loại cầu và so sánh doanh thu.','Nêu hai mẫu số 45 và 105. Giữ phân số |E| = 9/7 trước khi làm tròn để em kiểm tra từng phép chia.'],
        ['B3 · Nâng cao','Bạn là gia sư vi mô. Tôi nghĩ “giá tăng 25%, lượng giảm 25% nên doanh thu giữ nguyên”. Hãy kiểm tra bằng phép nhân, rồi giải thích bằng hai tỷ lệ trung điểm và |E|. Theo mẫu “sai ở đâu → sửa thế nào”, chỉ rõ vai trò của mẫu số. Kết bằng câu hỏi đổi chiều và đáp án ngắn.','Kiểm tra tích 1,25 × 0,75 = 0,9375. Khi đảo chiều, |E| vẫn bằng 9/7 nhưng doanh thu tăng 6,67% so với mức thấp.']
      ])}
      <div class="panel">
        <p><strong>Em tính lại doanh thu.</strong> Rạp thu 40.000 × 120 = 4.800.000 đồng trước khi tăng giá và 50.000 × 90 = 4.500.000 đồng sau đó. Cùng 300.000 đồng chênh lệch, mức giảm là 6,25% so với 4,8 triệu, còn mức tăng khi đảo chiều là 6,67% so với 4,5 triệu.</p>
        <p><strong>Em kiểm tra độ co giãn.</strong> Theo phương pháp trung điểm, giá tăng 10/45 ≈ 22,22%, lượng giảm 30/105 ≈ 28,57%. Em tính được |E| = (30/105) ÷ (10/45) = 9/7 ≈ 1,29. Cầu co giãn trên khoảng giá này.</p>
      </div>
      <h4>C · Bộ câu hỏi nào giúp em tự chấm?</h4>
      <ul>
        <li><strong>C1</strong> gồm bốn câu nối tiếp về một rạp phim, chưa có đáp án. Em tính lại câu 4 và thấy rạp cần bán ít nhất 800 vé để giữ doanh thu.</li>
        <li><strong>C2</strong> có một câu nhớ, một câu hiểu và hai câu vận dụng. Bốn đáp án nằm cuối đề, chưa giải thích lỗi thường gặp.</li>
        <li><strong>C3</strong> có bốn đáp án kèm bốn lưu ý về lỗi. Ở câu 2, lấy trung điểm cho mức tăng giá 40/100 = 40%, còn lấy giá gốc cho 40/80 = 50%.</li>
      </ul>
      <p>Ở câu 4 của C3, rạp giảm giá vào dịp lễ và doanh thu tăng. Em sửa đáp án “Sai” thành “Chưa đủ dữ kiện để kết luận |E| &gt; 1” vì riêng dịp lễ cũng có thể làm nhiều người muốn đi xem phim hơn.</p>
      <h4>Tài liệu đối chiếu</h4>
      <p>Greenlaw, Shapiro và MacDonald (2022). <em>Principles of Economics 3e</em>. OpenStax, ${source('https://openstax.org/books/principles-economics-3e/pages/5-1-price-elasticity-of-demand-and-price-elasticity-of-supply','mục 5.1')} và ${source('https://openstax.org/books/principles-economics-3e/pages/5-3-elasticity-and-pricing','mục 5.3, bảng 5.3')}.</p>`,
    product:'Bốn hình trong nhật ký ghi lại phản hồi A3, một phần lời giải B3, ba prompt C1–C3 và hai câu kèm đáp án của C3.',
    analysis:'Cả ba bản B đều tính đúng. B2 giúp em dò phép chia, còn B3 chỉ ra bước suy luận sai khi em cho rằng hai mức 25% triệt tiêu nhau.',
    strength:'Em dùng cùng dữ kiện để đối chiếu ba cách hỏi và tự kiểm tra kết quả bằng phép tính.',
    limit:'Mỗi prompt chỉ chạy một lần. Bản nâng cao thay đổi nhiều yếu tố cùng lúc nên em chưa tách được tác dụng của từng yếu tố.',
    lesson:'Khi cần tóm tắt để ra quyết định, em sẽ nêu rõ số liệu và điều kiện bắt buộc phải giữ.',
    integrity:'Em lưu phản hồi đầu tiên của Codex và ghi riêng phần em tự sửa ở câu 4 của C3.',
    exhibit:'Ba phiên bản prompt', caption:'Đối chiếu câu lệnh, lời giải và đáp án tự luyện.', cover:2, samples:[1,3], rows:[1,1,1,1]
  },
  {
    id:4, color:'teal', icon:'users',
    short:'Hợp tác trực tuyến',
    preview:'Phối hợp cùng nhóm khảo sát thói quen chi tiêu của sinh viên trong bảy ngày.',
    title:'Ứng dụng công cụ hợp tác trực tuyến trong quản lý dự án nhóm',
    chapter:'Giao tiếp và hợp tác trong môi trường số', task:'Bài tập 3 · Mục 4.4',
    summary:'Từ ngày 09 đến 15/11/2026, nhóm em khảo sát thói quen chi tiêu và quản lý tài chính cá nhân của sinh viên. Em phụ trách nội dung khảo sát và tổng hợp dữ liệu.',
    goals:[
      'Xây dựng bảng hỏi, thu thập phản hồi và tổng hợp số liệu để phân tích thực trạng chi tiêu.',
      'Theo dõi tiến độ cá nhân và phối hợp với các bạn trên cùng một bản báo cáo.',
      'Sắp xếp tài liệu để nhóm tìm lại được dữ liệu gốc khi cần đối chiếu.'
    ],
    tools:['Trello','Google Forms','Google Docs','Google Drive','Discord'],
    steps:[
      'Ngày đầu, em tạo thẻ Trello cho từng việc được giao, gắn nhãn màu theo mức ưu tiên, đặt hạn và lập danh sách kiểm tra.',
      'Em soạn bảng hỏi trên Google Forms, thu thập phản hồi, làm sạch dữ liệu và tổng hợp số liệu thống kê.',
      'Em tổ chức thư mục trên Google Drive để lưu tài liệu tham khảo, dữ liệu khảo sát và các bản thảo.',
      'Em viết phần phân tích và đề xuất giải pháp trên Google Docs. Khi phát hiện số liệu chưa thống nhất, em đặt câu hỏi ngay trong bình luận.',
      'Mỗi tối em báo tiến độ tại kênh #bao-cao-tien-do trên Discord. Em tham gia hai buổi họp thoại để thống nhất bố cục báo cáo.'
    ],
    body:`<h4>Một số thẻ trên bảng Trello</h4>
      ${comparison(['Trạng thái trong ảnh','Nhiệm vụ','Danh sách kiểm tra'],[
        ['Cần làm','Hoàn thiện báo cáo và xuất tệp PDF','Không hiển thị'],
        ['Đang làm','Viết phân tích cơ cấu chi tiêu','2/4 mục'],
        ['Hoàn thành','Thiết kế bảng hỏi Google Forms','4/4 mục'],
        ['Hoàn thành','Lập đề cương báo cáo','Không hiển thị'],
        ['Hoàn thành','Đề xuất giải pháp và kết luận','5/5 mục']
      ])}
      <p>Một số ngày trên thẻ nằm ngoài tuần khảo sát 09–15/11. Em dùng hình này để minh họa cách chia việc và theo dõi trạng thái.</p>
      <h4>Cách em lưu tài liệu khảo sát</h4>
      <p>Em đánh số bốn thư mục trên Google Drive theo thứ tự thực hiện dự án.</p>
      <ul>
        <li><code>01_Ke_hoach_du_an</code> lưu kế hoạch của nhóm.</li>
        <li><code>02_Tai_lieu_tham_khao</code> lưu tài liệu để tra cứu.</li>
        <li><code>03_Du_lieu_khao_sat</code> tập hợp dữ liệu khảo sát.</li>
        <li><code>04_San_pham_hoan_thien</code> lưu sản phẩm cuối cùng.</li>
      </ul>
      <p>Em đặt tên tệp theo thứ tự tên hạng mục, người thực hiện và ngày tháng. Chẳng hạn, <code>Bang_hoi_khao_sat_NhatLinh_1211.docx</code> là bảng hỏi của em ngày 12/11.</p>
      <h4>Ba vướng mắc khi làm việc chung</h4>
      <ul>
        <li><strong>Quên chuyển thẻ.</strong> Trong hai ngày đầu, em đã làm xong việc trên Google Docs nhưng quên cập nhật Trello. Em để sẵn bảng trên trình duyệt và dành hai phút cuối ngày để rà lại các thẻ.</li>
        <li><strong>Bố cục bị xô lệch.</strong> Ngày thứ tư, ba người cùng sửa báo cáo. Khi một bạn chèn bảng, phần em đang viết bị đổi phông chữ. Em đề xuất chia sẵn đề mục, mỗi người sửa trong phần của mình và giao một người căn chỉnh cuối cùng.</li>
        <li><strong>Câu hỏi bị trôi.</strong> Khi lịch học của các bạn lệch nhau, em gắn tên người cần trả lời và tóm tắt vấn đề ở đầu tin nhắn Discord. Với nội dung cần sửa, em gắn tên bạn ngay trong bình luận trên Google Docs.</li>
      </ul>`,
    product:'Hai hình trong báo cáo cá nhân minh họa bảng công việc trên Trello và cách em sắp xếp tài liệu trên Google Drive.',
    analysis:'Khi em quên chuyển thẻ, nhóm trưởng tưởng em chậm tiến độ dù phần việc trên Google Docs đã xong. Hai phút rà soát cuối ngày giúp em báo đúng tình hình cho nhóm.',
    strength:'Em có thể tìm lại bảng số liệu gốc trên Drive trong vài giây khi cần đối chiếu.',
    limit:'Lịch học khác nhau khiến một số câu hỏi trên Discord phải chờ lâu mới có phản hồi.',
    lesson:'Em sẽ chia sẵn đề mục trước khi cả nhóm cùng viết và dành bước căn chỉnh cuối cho một người.',
    integrity:'Khi góp ý cho bạn, em dùng chế độ đề xuất trên Google Docs để giữ lại nội dung gốc và bình luận riêng về số liệu cần kiểm tra.',
    exhibit:'Bảng công việc nhóm', caption:'Các thẻ Trello và bốn thư mục dùng chung trên Drive.', cover:0, layout:'tall', samples:[1], rows:[2]
  },
{
    id:5, color:'orange', icon:'palette',
    short:'Sáng tạo nội dung với AI',
    preview:'Thiết kế infographic giúp sinh viên nhận diện bốn hình thức lừa đảo tài chính.',
    title:'Ứng dụng AI tạo sinh trong sáng tạo nội dung số đa phương tiện',
    chapter:'Sáng tạo nội dung số', task:'Bài tập 2 · Mục 5.4',
    summary:'Em thiết kế một infographic về bốn chiêu trò lừa đảo tài chính trực tuyến nhắm vào sinh viên. Trong mỗi ô, em đặt cách phòng tránh ngay dưới dấu hiệu nhận biết.',
    goals:[
      'Giúp sinh viên từ 18 đến 22 tuổi nhận diện các tình huống lừa đảo liên quan đến tiền và tài khoản cá nhân.',
      'Diễn đạt ngắn gọn cách bảo vệ tài khoản ngân hàng và thông tin định danh điện tử.'
    ],
    tools:['Google Gemini','ChatGPT (GPT-4o)','DALL·E 3','Microsoft Designer','Canva AI'],
    steps:[
      'Em chọn bốn tình huống gồm tin nhắn giả mạo ngân hàng, ứng dụng cho vay lãi cao, tuyển cộng tác viên đòi tiền cọc và cuộc gọi giả danh cập nhật VNeID hoặc sinh trắc học.',
      'Em so sánh gợi ý của Gemini và ChatGPT theo bối cảnh Việt Nam, giọng văn và giới hạn 35 chữ cho mỗi mục.',
      'Em kết hợp các tình huống của Gemini với cách rút gọn câu của ChatGPT, rồi đối chiếu thuật ngữ với khuyến cáo của Ngân hàng Nhà nước.',
      'Em dùng DALL·E 3 trong Microsoft Designer để tạo hình điện thoại, thẻ ngân hàng và tấm khiên cảnh báo.',
      'Trên Canva, em chia nội dung thành hai cột, đánh số bốn ô và in đậm cụm “Phòng tránh”.'
    ],
    body:`<h4>Hai cách viết lời cảnh báo</h4>
      ${comparison(['Tiêu chí','Google Gemini','ChatGPT'],[
        ['Bối cảnh','Nêu tin nhắn giả mạo thương hiệu, sinh trắc học ngân hàng và VNeID.','Đề cập cả những hình thức phổ biến ở nhiều nước như thư điện tử giả mạo.'],
        ['Độ dài mỗi mục','Khoảng 35–42 chữ, có mục vượt giới hạn.','Khoảng 30–35 chữ, sát yêu cầu.'],
        ['Giọng văn','Gần gũi với sinh viên, dùng lời nhắc trực tiếp.','Diễn đạt gọn và nhất quán, đôi chỗ hơi cứng.']
      ])}
      <h4>Điều chỉnh hình minh họa</h4>
      <p>Bản đầu có nền tối và chữ trên màn hình bị biến dạng. Em thêm cụm “no text, clean white background” vào câu lệnh. Ở bản sau, hình điện thoại nổi bật trên nền trắng và dễ tách khỏi nền khi dàn trang.</p>
      <h4>Nhận diện 4 chiêu trò lừa đảo tài chính trực tuyến nhắm vào sinh viên</h4>
      <p class="note">Ô số 1 trong ảnh gốc chỉ ghi “1900”, chưa có số tổng đài đầy đủ.</p>
      <button class="poster" data-show="5:3" aria-label="Phóng to infographic"><img src="assets/bai-5/06.webp" width="943" height="2001" loading="lazy" alt="Infographic gốc về bốn chiêu trò lừa đảo tài chính nhắm vào sinh viên"></button>`,
    product:'Ba ảnh dưới đây ghi lại gợi ý của ChatGPT, hình minh họa đã chỉnh và bố cục trên Canva. Infographic hoàn chỉnh nằm ở phần sản phẩm phía trên.',
    analysis:'Ở ô tuyển cộng tác viên, chi tiết “chuyển tiền cọc” nối trực tiếp lời hứa “việc nhẹ lương cao” với lời nhắc không chuyển tiền trước để nhận việc.',
    strength:'Em có thể dùng cách viết ngắn của ChatGPT mà vẫn giữ được các chi tiết về VNeID và sinh trắc học từ gợi ý của Gemini.',
    limit:'Công cụ tạo ảnh còn dễ làm sai chữ tiếng Việt có dấu và thêm chi tiết ngoài yêu cầu.',
    lesson:'Em cần kiểm tra từng thuật ngữ và số liên hệ với nguồn chính thức trước khi chia sẻ nội dung tài chính.',
    integrity:'Em ghi rõ vai trò của từng công cụ và tránh đưa số tài khoản, dữ liệu nội bộ hay thông tin cá nhân nhạy cảm vào câu lệnh.',
    exhibit:'Infographic an toàn tài chính', caption:'Bốn tình huống lừa đảo và cách phòng tránh dành cho sinh viên.',
    cover:3, layout:'tall', samples:[0], rows:[2,2]
  },
  {
    id:6, color:'cyan', icon:'shield',
    short:'Sử dụng AI có trách nhiệm',
    preview:'Đọc lại bản nháp của Gemini và xây dựng sáu nguyên tắc dùng AI trong học tập.',
    title:'Sử dụng trí tuệ nhân tạo có trách nhiệm và đạo đức trong học tập và nghiên cứu',
    chapter:'An toàn và liêm chính học thuật trong môi trường số', task:'Bài tập 4 · Mục 6.4',
    summary:'Em dùng Gemini để lập dàn ý và viết nháp về tác động của AI đến cơ hội việc làm của sinh viên mới ra trường tại Việt Nam. Từ việc đọc và sửa bản nháp, em xây dựng sáu nguyên tắc sử dụng AI trong học tập.',
    goals:[
      'Phân biệt việc nhờ AI hỗ trợ với hành vi gian lận học thuật.',
      'Đánh giá phần AI viết, tự biên tập và ghi rõ công cụ đã tham gia vào những bước nào.',
      'Xác định cách bảo vệ dữ liệu, tôn trọng bản quyền và kiểm chứng nguồn khi học cùng AI.'
    ],
    tools:['Google Gemini'],
    steps:[
      'Trong phần tìm hiểu về ĐHQGHN, em phân biệt việc nhờ AI lập dàn ý, rà lỗi với hành vi sao chép bài hoặc tạo số liệu giả. Em ghi lại ba câu lệnh đã dùng với Gemini.',
      '<strong>Lập dàn ý.</strong> “Hãy đóng vai cố vấn hướng nghiệp đại học, lập dàn ý 3 luận điểm chính cho bài viết 300 chữ về cơ hội và thách thức của AI đối với sinh viên mới ra trường tại Việt Nam.”',
      '<strong>Viết nháp.</strong> “Dựa trên dàn ý trên, hãy viết một đoạn văn khoảng 250-300 chữ văn phong học thuật, súc tích, có tính thực tiễn tại Việt Nam.”',
      '<strong>Rà soát.</strong> “Hãy chỉ ra 2 điểm còn chung chung trong đoạn văn trên và gợi ý cách bổ sung góc nhìn về kỹ năng thích ứng của sinh viên.”',
      'Em giữ bố cục ba phần, viết lại mở bài, bổ sung ví dụ về công việc và chỉnh câu kết để nhấn mạnh vai trò của người học.'
    ],
    body:`<h4>Từ bản nháp đến phần em biên tập</h4>
      <p>Em giữ bố cục ba phần của bản nháp, viết lại phần mở đầu và thêm ví dụ về xử lý dữ liệu, lập trình và lên ý tưởng truyền thông. Khi đối chiếu hai câu kết, em thấy bản sửa nói rõ hơn những kỹ năng sinh viên cần rèn.</p>
      <div class="panel">
        <p><strong>Trích bản nháp của Gemini</strong> “Để không bị đào thải, sinh viên Việt Nam cần chủ động trang bị kỹ năng làm chủ công cụ AI kết hợp với tư duy phản biện, trí tuệ cảm xúc và năng lực tự học suốt đời.”</p>
        <p><strong>Trích bản em biên tập</strong> “Do đó, bên cạnh kiến thức chuyên môn, sinh viên Việt Nam cần rèn luyện tư duy phản biện, năng lực kiểm chứng thông tin và kỹ năng giao tiếp thấu cảm để khẳng định giá trị bản thân.”</p>
      </div>
      <h4>Ranh giới khi nhờ AI hỗ trợ</h4>
      ${comparison(['Khía cạnh','Cách em dùng AI','Điều cần tránh'],[
        ['Hỗ trợ và gian lận','Hỏi về khái niệm khó hoặc nhờ soát lỗi trong bài em tự viết.','Sao chép lời giải hoặc bài luận do AI viết để nộp.'],
        ['Sở hữu trí tuệ và trích dẫn','Khai báo công cụ, tìm và dẫn công trình gốc.','Dùng nguồn do AI bịa ra hoặc tải lên tài liệu có bản quyền khi chưa được phép.'],
        ['Tư duy và kỹ năng','Đặt câu hỏi ngược lại và đối chiếu câu trả lời với nhiều nguồn.','Để AI làm thay các bước đọc, phân tích và viết bài.']
      ])}
      <h4>Sáu nguyên tắc cá nhân</h4>
      <ol class="principles">
        <li><strong>Con người làm trung tâm</strong> Em dùng AI để gợi ý và hỗ trợ kỹ thuật, tự suy nghĩ và viết bài.</li>
        <li><strong>Kiểm chứng đa nguồn</strong> Em đối chiếu số liệu, sự kiện và trích dẫn với giáo trình và bài báo khoa học.</li>
        <li><strong>Minh bạch tuyệt đối</strong> Em ghi tên công cụ, mục đích sử dụng và lưu lại các câu lệnh.</li>
        <li><strong>Bảo mật dữ liệu và bản quyền</strong> Em không đưa dữ liệu nhạy cảm, nghiên cứu chưa công bố hay tài liệu có bản quyền của trường lên AI công cộng.</li>
        <li><strong>Tư duy phản biện và liêm chính</strong> Em chất vấn câu trả lời để nhận ra thiên kiến và trình bày góc nhìn của mình.</li>
        <li><strong>Học tập suốt đời cùng công nghệ</strong> Em rèn cách đặt câu hỏi cho AI, đồng thời trau dồi đạo đức nghề nghiệp và sự thấu cảm.</li>
      </ol>`,
    product:'Ba ảnh ghi lại dàn ý, bản nháp và góp ý của Gemini về kỹ năng thích ứng.',
    analysis:'Khi đọc lại lời khuyên về kỹ năng AI, em nhận ra biết sử dụng một công cụ cơ bản và biết đưa công cụ đó vào công việc là hai yêu cầu khác nhau.',
    strength:'Dàn ý ba phần giúp em trình bày cả cơ hội, thách thức và cách sinh viên thích ứng.',
    limit:'Bản nháp còn thiếu dẫn chứng cụ thể về doanh nghiệp Việt Nam.',
    lesson:'Em cần hỏi lại những lời khuyên chung chung và gắn từng kỹ năng với công việc mà sinh viên có thể làm.',
    integrity:'Trong báo cáo, em khai báo việc dùng Google Gemini để lập dàn ý và tạo bản nháp, đồng thời trình bày riêng phần em biên tập.',
    exhibit:'Ba bước làm việc với Gemini', caption:'Từ dàn ý đến góp ý cho bài viết về sinh viên mới ra trường.',
    cover:0, layout:'tall', samples:[1,2], rows:[3]
  }
];

// Tám kỹ năng, mức tự đánh giá và ví dụ ứng dụng.
// Mỗi năng lực chỉ có một mức tự đánh giá dùng chung cho bảng và biểu đồ.
const skillLevels = ['Cần hướng dẫn', 'Cơ bản', 'Khá', 'Thành thạo'];
const skills = [
  {
    name:'Quản lý tệp và dữ liệu số', axis:'Quản lý tệp', level:'Thành thạo', icon:'folder', color:'blue',
    description:'Tạo thư mục, đổi tên và di chuyển tệp.', use:'Kiểm tra vị trí tệp trong thư mục TaiLieu.',
    project:1, evidence:'Em tạo thư mục TaiLieu trên iCloud Drive, chuyển tệp GhiChuQuanTrong vào đó rồi kiểm tra cách khôi phục tệp đã xoá.'
  },
  {
    name:'Tìm kiếm học thuật', axis:'Tìm kiếm học thuật', level:'Thành thạo', icon:'search', color:'pink',
    description:'Tra cứu bằng từ khóa tiếng Việt và tiếng Anh.', use:'Tìm lại bài báo về chuyển đổi số ngân hàng.',
    project:2, evidence:'Em tìm chủ đề Fintech trên Google và Google Scholar rồi tra “bank efficiency” và “Vietnam” trên IDEAS/RePEc.'
  },
  {
    name:'Đánh giá độ tin cậy', axis:'Đánh giá nguồn', level:'Thành thạo', icon:'book', color:'purple',
    description:'Đọc mẫu nghiên cứu, phương pháp và giới hạn.', use:'Đối chiếu các cách đo hiệu quả ngân hàng.',
    project:2, evidence:'Khi hai nghiên cứu cho kết quả khác nhau, em đối chiếu mẫu 13 và 27 ngân hàng trước khi diễn giải kết luận.'
  },
  {
    name:'Viết prompt hiệu quả', axis:'Viết prompt', level:'Thành thạo', icon:'chat', color:'cyan',
    description:'Giữ nguyên dữ kiện, thay yêu cầu và đối chiếu lời giải.', use:'Tạo câu hỏi tự luyện có đáp án tách riêng.',
    project:3, evidence:'Em yêu cầu AI kiểm tra giả thuyết hai mức 25% triệt tiêu nhau, rồi tự tính lại và thấy doanh thu giảm 6,25%.'
  },
  {
    name:'Làm việc nhóm trực tuyến', axis:'Làm việc nhóm', level:'Khá', icon:'users', color:'teal',
    description:'Giao việc, nhắc hạn và phản hồi ngay trên tài liệu.', use:'Ghi tiến độ viết báo cáo vào thẻ Trello.',
    project:4, evidence:'Trong dự án khảo sát chi tiêu, em dành hai phút cuối ngày cập nhật thẻ Trello và dùng bình luận trên Google Docs để nhắc đúng người.'
  },
  {
    name:'Sáng tạo nội dung số với AI', axis:'Sáng tạo nội dung', level:'Khá', icon:'palette', color:'orange',
    description:'Chọn ý, tạo hình và tự biên tập theo đối tượng đọc.', use:'Dàn trang infographic về bốn tình huống lừa đảo.',
    project:5, evidence:'Em chọn tình huống giả mạo ngân hàng từ gợi ý của AI và đặt lời khuyên ngay dưới từng dấu hiệu trong infographic.'
  },
  {
    name:'Sử dụng AI có trách nhiệm', axis:'AI có trách nhiệm', level:'Khá', icon:'shield', color:'blue',
    description:'Bảo vệ dữ liệu, kiểm chứng và khai báo công cụ.', use:'Nhận ra những đoạn còn chung chung trong bản nháp.',
    project:6, evidence:'Em nhận ra bản nháp của Gemini còn thiếu ví dụ về doanh nghiệp Việt Nam. Em giữ dàn ý, viết lại phần mở đầu và bổ sung ví dụ.'
  },
  {
    name:'Tự đánh giá và cải thiện', axis:'Tự đánh giá', level:'Thành thạo', icon:'target', color:'pink',
    description:'So bản đầu với bản sửa và giải thích lựa chọn.', use:'Ghi lại điều kiện bị bỏ sót để sửa câu hỏi lần sau.',
    project:3, evidence:'Khi so sánh các phiên bản câu lệnh, em phát hiện bản tóm tắt A2 bỏ sót giới hạn 15.000 chỗ, còn bản A3 giữ được con số này.'
  }
];

// Ảnh và chú thích theo từng bài.
const media = [
  [
    ["01.webp","Mở ứng dụng Tệp, kiểm tra danh sách gần đây.",1737,2500],
    ["02.webp","Tạo thư mục ThucHanh_Mai Nhật Linh trên iCloud Drive.",1737,805],
    ["03.webp","Tạo một văn bản trống trên iPad.",1737,2500],
    ["04.webp","Đổi tên tệp thành GhiChuQuanTrong.",1737,805],
    ["05.webp","Tạo thư mục con TaiLieu bên cạnh tệp GhiChuQuanTrong.",1737,805],
    ["06.webp","Mở trình đơn để sao chép hoặc di chuyển tệp.",1737,1630],
    ["07.webp","Kiểm tra tệp GhiChuQuanTrong trong thư mục TaiLieu.",1737,805],
    ["08.webp","Thư mục TaiLieu trống sau khi chuyển tệp vào thùng rác.",1737,2500],
    ["09.webp","Xem hai lựa chọn xóa ngay hoặc khôi phục trong mục Đã xóa gần đây.",1737,1100]
  ],
  [
    ["01.webp","Bảng đánh giá ban đầu về độ tin cậy của 10 nguồn liên quan đến chuyển đổi số ngân hàng.",828,447],
    ["02.webp","Tìm “fintech trong ngân hàng” trên Google, từ phần tổng quan AI tới bản PDF của Khoa Ngân hàng, UEH.",828,1792],
    ["03.webp","Tìm “Fintech ngân hàng Việt Nam” trên Google Scholar để so sánh tác giả, năm và nơi công bố.",829,1792]
  ],
  [
    ["01.webp","Phản hồi A3 của Codex giữ lại giới hạn 15.000 vé.",1800,364],
    ["02.webp","Phản hồi B3 giải thích vì sao hai mức thay đổi 25% vẫn khiến doanh thu giảm 6,25%.",1800,418],
    ["03.webp","Ba phiên bản prompt C1, C2 và C3 để tạo đề ôn tập môn Kinh tế vi mô.",1800,582],
    ["04.webp","Trích câu 2 và câu 4 kèm đáp án của Codex cho yêu cầu C3.",1800,530]
  ],
  [
    ["01.webp","Hình minh họa bảng Trello với ba cột Cần làm, Đang làm và Hoàn thành.",896,1200],
    ["03.webp","Hình minh họa cách sắp xếp tài liệu khảo sát trên Google Drive.",896,1200]
  ],
  [
    ["01.webp","Gợi ý của ChatGPT cho phần cảnh báo tin nhắn giả mạo ngân hàng.",828,1792],
    ["04.webp","Hình minh họa đã tinh chỉnh với điện thoại, thẻ ngân hàng và khiên bảo vệ.",1240,1268],
    ["05.webp","Bố cục infographic trong trình biên tập Canva trên điện thoại.",828,1792],
    ["06.webp","Infographic gốc về bốn hình thức lừa đảo. Ô đầu chỉ ghi “1900”, chưa có số tổng đài đầy đủ.",943,2001]
  ],
  [
    ["01.webp","Dàn ý do Gemini gợi ý cho chủ đề AI và cơ hội việc làm của sinh viên mới tốt nghiệp.",828,1792],
    ["02.webp","Câu lệnh yêu cầu viết bản nháp từ dàn ý và một phần phản hồi của Gemini.",828,1792],
    ["03.webp","Yêu cầu Gemini tìm hai điểm chung chung và góp ý về kỹ năng thích ứng.",828,1792]
  ]
];
