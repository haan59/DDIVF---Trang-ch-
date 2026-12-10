/* Đông Đô IVF Center – chuyển đổi Việt / Anh.
   Cách hoạt động: tra từ điển theo từng đoạn chữ trong trang (văn bản và thuộc tính alt, aria-label, placeholder, title).
   Muốn sửa bản dịch: chỉnh vế phải trong EN. Muốn thêm chữ mới: thêm một dòng "chữ tiếng Việt": "English". */
(function(){
'use strict';
var EN={
  "8 năm mong con, 2 lần IVF và 4 lần IUI thất bại tại Nhật Bản": "8 years trying for a baby, with 2 failed IVF and 4 failed IUI attempts in Japan",
  "17 năm mong con, 9 lần IVF thất bại tại Đức vì vô sinh không rõ nguyên nhân": "17 years trying for a baby, 9 failed IVF attempts in Germany due to unexplained infertility",
  "Phép màu IVF sau 2 năm vì tắc vòi trứng và tinh trùng yếu": "An IVF miracle after 2 years of blocked fallopian tubes and weak sperm",
  "Hiếm muộn 6 năm - tắc hai vòi trứng và hai lần mang thai kỳ diệu": "6 years of infertility - two blocked fallopian tubes and two miraculous pregnancies",
  "Giám đốc Đông Đô IVF Center - \"Ông Bố nghìn con\".": "Director of Đông Đô IVF Center - the \"Father of a thousand children\".",
  "Đào tạo Hỗ trợ sinh sản Chuyên sâu - Bệnh viện DREUX - Cộng hoà Pháp.": "Advanced assisted reproduction training - DREUX Hospital, French Republic.",
  "Chứng chỉ Xét nghiệm Di Truyền trong Sàng lọc trước sinh và sơ sinh.": "Certificate in genetic testing for prenatal and newborn screening.",
  "Điều trị Thành Công cho các bệnh nhân đến từ 54+ Quốc Gia như Dubai, Mỹ, Nhật Bản, Đức, Ba Lan, Úc....": "Successfully treated patients from 54+ countries such as Dubai, the US, Japan, Germany, Poland, Australia....",
  "Trưởng khoa Phụ Sản Bệnh viện Đông Đô - Bác sĩ Nụ Cười.": "Head of Obstetrics & Gynecology, Đông Đô Hospital - the \"Smiling Doctor\".",
  "Hơn 10 năm công tác với vai trò Bác sĩ Sản phụ khoa - Bệnh viện E Trung Ương (2010 - 2020).": "Over 10 years as an Obstetrics & Gynecology doctor - E Central Hospital (2010 - 2020).",
  "Đào tạo chuyên ngành Sản phụ khoa - Đại học Y Hà Nội (2016 - 2018).": "Obstetrics & Gynecology specialty training - Hanoi Medical University (2016 - 2018).",
  "Chứng chỉ siêu âm nâng cao.": "Advanced ultrasound certificate.",
  "Đào tạo nội soi cổ tử cung, đốt điện cổ tử cung, cấy que tránh thai.": "Trained in colposcopy, cervical electrocautery and contraceptive implant insertion.",
  "Trực tiếp tham gia phẫu thuật nội soi.": "Personally performs laparoscopic surgery.",
  "Khám và chữa bệnh Sản phụ khoa, Nam khoa": "Examination and treatment in Obstetrics & Gynecology and Andrology",
  "Khám và điều trị vô sinh hiếm muộn (IVF, IUI).": "Examination and treatment of infertility (IVF, IUI).",
  "Siêu âm Sản phụ khoa và theo dõi thai kỳ.": "Obstetric & gynecologic ultrasound and pregnancy monitoring.",
  "Soi đốt cổ tử cung, khâu eo cổ tử cung.": "Cervical colposcopy and cauterization, cervical cerclage.",
  "Trực tiếp Đỡ đẻ, Mổ đẻ.": "Personally performs vaginal deliveries and C-sections.",
  "Trưởng Labo – trái tim của Đông Đô IVF Center.": "Head of the Lab – the heart of Đông Đô IVF Center.",
  "Hơn 10 năm kinh nghiệm trong lĩnh vực Phôi học lâm sàng và Công nghệ sinh học.": "Over 10 years of experience in clinical embryology and biotechnology.",
  "Nền tảng chuyên môn vững chắc, đào tạo chuyên sâu tại Cộng hòa Séc (2013).": "Solid professional foundation, with advanced training in the Czech Republic (2013).",
  "Chuyên viên Phôi học đơn vị Hỗ trợ sinh sản - Bệnh viện Bạch Mai (2013 - 2020).": "Embryologist, Assisted Reproduction Unit - Bach Mai Hospital (2013 - 2020).",
  "Thạc sỹ Sinh học - Viện Hàn Lâm Khoa học và Công nghệ Việt Nam (2019 - 2021).": "Master of Biology - Vietnam Academy of Science and Technology (2019 - 2021).",
  "Phó Labo - Chuyên gia phôi học.": "Deputy Head of the Lab - Embryology expert.",
  "Gần 15 năm kinh nghiệm trong lĩnh vực Phôi học lâm sàng và Công nghệ sinh học.": "Nearly 15 years of experience in clinical embryology and biotechnology.",
  "Bằng Tiến sĩ Y sinh phân tử tại Đại học Quốc gia Chonnam (Hàn Quốc), có kinh nghiệm nghiên cứu và đào tạo quốc tế (2014 - 2020).": "PhD in Molecular Biomedicine from Chonnam National University (South Korea), with international research and training experience (2014 - 2020).",
  "Nghiên cứu viên - Viện Hàn Lâm Khoa học và Công nghệ Việt Nam (2010 - 2014).": "Researcher - Vietnam Academy of Science and Technology (2010 - 2014).",
  "Tham gia phát triển, ứng dụng các kỹ thuật tiên tiến trong điều trị IVF.": "Involved in developing and applying advanced techniques in IVF treatment.",
  "Đào tạo chuyên sâu về Đông - Rã đông Phôi.": "Advanced training in embryo freezing and thawing.",
  "Bác sĩ Chuyên khoa Sản phụ khoa - Hỗ Trợ Sinh Sản.": "Obstetrics & Gynecology specialist - Assisted Reproduction.",
  "Gần 10 năm kinh nghiệm trong lĩnh vực Sản phụ khoa và Hỗ Trợ Sinh Sản.": "Nearly 10 years of experience in obstetrics, gynecology and assisted reproduction.",
  "Tốt nghiệp Bác sĩ Đa Khoa - Học Viện Quân Y (2011 - 2017).": "Graduated as a General Practitioner - Military Medical Academy (2011 - 2017).",
  "Đào tạo Chuyên khoa Sản - Đại Học Y Hà Nội (2017 - 2018).": "Obstetrics specialty training - Hanoi Medical University (2017 - 2018).",
  "Đào tạo Chuyên khoa Hỗ Trợ Sinh Sản - Bệnh viện Từ Dũ (2018).": "Assisted reproduction specialty training - Tu Du Hospital (2018).",
  "Đào tạo Chuyên khoa Hỗ Trợ Sinh Sản - Bệnh viện Từ Dữ (2018).": "Assisted reproduction specialty training - Tu Du Hospital (2018).",
  "Bác sĩ Hỗ Trợ Sinh Sản - Bệnh viện Đa khoa Hoè Nhai (2018 - 2020).": "Assisted reproduction doctor - Hoe Nhai General Hospital (2018 - 2020).",
  "Tư vấn Dinh Dưỡng cải thiện sức khoẻ sinh sản tối ưu điều trị vô sinh hiếm muộn.": "Nutrition counseling to optimize reproductive health in infertility treatment.",
  "Tốt nghiệp Y Khoa - Đại Học Y Dược Hải Phòng.": "Graduated in Medicine - Hai Phong University of Medicine and Pharmacy.",
  "Đào tạo Sản phụ khoa - Bệnh viện Phụ Sản Trung Ương (2023 - 2025).": "Obstetrics & Gynecology training - National Hospital of Obstetrics and Gynecology (2023 - 2025).",
  "Chứng chỉ Siêu âm Sản phụ khoa - Tư vấn sức khoẻ sinh sản.": "Obstetric & gynecologic ultrasound certificate - reproductive health counseling.",
  "Tư vấn hỗ trợ các cặp vợ chồng trong hành trình điều trị Vô Sinh Hiếm Muộn.": "Counseling and supporting couples throughout their infertility treatment journey.",
  "Gần 15 năm kinh nghiệm trong lĩnh vực Công nghệ sinh học.": "Nearly 15 years of experience in biotechnology.",
  "Thạc sĩ Công nghệ sinh học - Đại Học Bách Khoa Hà Nội (2015).": "Master of Biotechnology - Hanoi University of Science and Technology (2015).",
  "Chuyên viên Phôi học - Lab IVF Tâm Anh Hà Nội (2016 - 2018).": "Embryologist - Tam Anh Hanoi IVF Lab (2016 - 2018).",
  "Chuyên viên Phôi học - Lab Bệnh viện Đa khoa Hoè Nhai (2018 - 2020).": "Embryologist - Hoe Nhai General Hospital Lab (2018 - 2020).",
  "Đào tạo kỹ thuật lọc rửa tinh trùng cho IUI (2017).": "Trained in sperm washing for IUI (2017).",
  "Chứng chỉ đông noãn phôi bằng phương pháp thuỷ tinh hoá Kitazato - Cryotech (2019).": "Certificate in egg and embryo freezing by vitrification, Kitazato - Cryotech (2019).",
  "Bác sĩ Đa khoa - Đại Học Y Hà Nội (2014 - 2020).": "General Practitioner - Hanoi Medical University (2014 - 2020).",
  "Đào tạo Chuyên khoa Sản phụ khoa - Bệnh viện Phụ sản Hà Nội (2020 - 2022).": "Obstetrics & Gynecology specialty training - Hanoi Obstetrics and Gynecology Hospital (2020 - 2022).",
  "Chứng chỉ Siêu âm Sản phụ khoa (2022).": "Obstetric & gynecologic ultrasound certificate (2022).",
  "Tư vấn kế hoạch hoá gia đình, tiền hôn nhân và chăm sóc thai kỳ.": "Counseling on family planning, premarital care and pregnancy care.",
  "Gần 10 năm kinh nghiệm trong lĩnh vực Hỗ Trợ Sinh Sản.": "Nearly 10 years of experience in assisted reproduction.",
  "Tốt nghiệp Bác sĩ Đa khoa - Học viện Quân Y (2011 - 2017).": "Graduated as a General Practitioner - Military Medical Academy (2011 - 2017).",
  "Đào tạo chứng chỉ Sản phụ khoa - Đại học Y Hà Nội (2019).": "Obstetrics & Gynecology certificate training - Hanoi Medical University (2019).",
  "Đào tạo chứng chỉ Nam Khoa - Đại học Y Hà Nội (2025).": "Andrology certificate training - Hanoi Medical University (2025).",
  "Điều trị Nam khoa, Hỗ trợ sinh sản Nam giới.": "Andrology treatment and male assisted reproduction.",
  "Chú trọng đầu tư và ứng dụng các công nghệ hỗ trợ sinh sản hiện đại nhất nhằm tối ưu từng bước trong chu kỳ IVF.": "Focused on investing in and applying the most modern assisted reproduction technologies to optimize every step of the IVF cycle.",
  "[IVF - Trao Phép Màu] Tìm Tinh Trùng Bằng Microtese - Gieo Mầm Sống Đến Vùng Cao Của Tổ Quốc": "[IVF - Miracle Delivery] Finding Sperm with Micro-TESE - Planting Seeds of Life in the Highlands of Vietnam",
  "15 Năm Chạy Chữa Tìm Con Vì Buồng Trứng Đa Nang Và Hạnh Phúc Ở Tuổi 40": "15 Years Seeking a Child with Polycystic Ovaries, and Happiness at Age 40",
  "10 Năm - 3 Lần IVF Chưa May Mắn, Thành Công Ngay Lần Đầu Tiên Tại Đông Đô IVF Center": "10 Years and 3 Unsuccessful IVF Cycles, Then Success on the Very First Try at Đông Đô IVF Center",
  "Ưu đãi Sinh Nhật 7 năm": "7th Anniversary Birthday Offer",
  "Trữ Trứng Bảo vệ đặc quyền": "Egg Freezing – Protecting Your Privilege",
  "Bác Cương và Gia Đình Hồ Ngọc Hà": "Dr. Cương and Hồ Ngọc Hà's family",
  "Nguyễn Văn A": "John Smith",
  "Gia đình đón con sau 2 lần IVF và 4 lần IUI thất bại tại Nhật Bản": "Family welcoming a baby after 2 failed IVF and 4 failed IUI attempts in Japan",
  "Gia đình đón con sau 17 năm mong con và 9 lần IVF thất bại tại Đức": "Family welcoming a baby after 17 years of trying and 9 failed IVF attempts in Germany",
  "Gia đình đón con sau 7 năm vô sinh không rõ nguyên nhân": "Family welcoming a baby after 7 years of unexplained infertility",
  "Gia đình đón con sau 16 năm tìm con do tinh trùng yếu": "Family welcoming a baby after 16 years of trying due to weak sperm",
  "Gia đình đón con sau IVF vì tắc vòi trứng, tinh trùng yếu và độ phân mảnh ADN cao": "Family welcoming a baby after IVF for blocked fallopian tubes, weak sperm and high DNA fragmentation",
  "Gia đình đón con sau 6 năm hiếm muộn vì tắc hai vòi trứng": "Family welcoming a baby after 6 years of infertility due to two blocked fallopian tubes",
  "Sơ đồ di truyền bệnh Thalassemia (tan máu bẩm sinh)": "Thalassemia (congenital hemolytic anemia) inheritance diagram",
  "Hệ thống vi thao tác trong phòng Lab sàng lọc di truyền phôi": "Micromanipulation system in the embryo genetic screening lab",
  "Ưu đãi Sinh nhật 7 năm": "7th Anniversary Offers",
  "Ưu đãi Sinh nhật 7 năm: miễn phí 100% phí khám, gói xét nghiệm tiền IVF chuẩn y khoa, voucher 31 triệu đồng công nghệ IVF.": "7th Anniversary Offers: 100% free consultation fee, medical-standard pre-IVF test package, 31 million VND voucher for IVF technology.",
  "Miễn phí": "",
  "phí khám": "free consultation fee",
  "Gói xét nghiệm tiền IVF chuẩn y khoa": "Medical-standard pre-IVF test package",
  "Voucher": "Voucher",
  "31 triệu đồng": "31 million VND",
  "công nghệ IVF": "for IVF technology",
  "Xem chi tiết": "View details",
  "Tổng đài hạnh phúc": "Happiness Hotline",
  "Liên hệ": "Contact",
  "Hỗ trợ khách hàng": "Customer support",
  "Đặt lịch khám": "Book an appointment",
  "Trang chủ": "Home",
  "Giới thiệu": "About us",
  "Câu chuyện thương hiệu": "Brand story",
  "Cơ sở vật chất": "Facilities",
  "Lịch làm việc": "Working hours",
  "Tuyển dụng": "Careers",
  "Đội ngũ bác sĩ": "Our doctors",
  "Dịch vụ": "Services",
  "Trữ đông trứng": "Egg freezing",
  "Thụ tinh ống nghiệm (IVF) – ICSI": "In vitro fertilization (IVF) – ICSI",
  "IUI – Phương pháp bơm tinh trùng vào buồng tử cung": "IUI – Intrauterine insemination",
  "Khám vô sinh hiếm muộn": "Infertility consultation",
  "Khám thai định kỳ": "Routine prenatal check-ups",
  "Khám phụ khoa": "Gynecological exam",
  "Khám nam khoa": "Andrology exam",
  "Kỹ thuật HTSS": "ART techniques",
  "Zymot – Lọc rửa tinh trùng bằng công nghệ vi dòng chảy": "Zymot – Sperm washing with microfluidic technology",
  "Micro TESE – Hy vọng mới cho nam giới vô sinh nặng": "Micro TESE – New hope for men with severe infertility",
  "Lenshooke R11 – Phát hiện đứt gãy DNA chuỗi kép": "Lenshooke R11 – Detecting DNA double-strand breaks",
  "HYFOSY – đánh giá buồng tử cung và vòi trứng": "HyFoSy – Assessing the uterine cavity and fallopian tubes",
  "Lọc rửa tinh trùng với Lenshooke® CA0": "Sperm washing with Lenshooke® CA0",
  "LAH – Hỗ trợ phôi thoát màng bằng Laser": "LAH – Laser-assisted embryo hatching",
  "Công nghệ Nuôi cấy phôi bằng Time-lapse": "Time-lapse embryo culture technology",
  "Trữ đông tinh trùng": "Sperm freezing",
  "Nuôi cấy phôi ngày 5": "Day-5 embryo culture",
  "Thành tựu": "Achievements",
  "Em bé Đông Đô": "Đông Đô babies",
  "Báo chí nói về chúng tôi": "Press about us",
  "Kiến thức IVF": "IVF knowledge",
  "IVF là gì": "What is IVF?",
  "Chi phí IVF": "IVF cost",
  "Quy trình IVF": "IVF process",
  "Kinh nghiệm IVF": "IVF experiences",
  "Tìm nguyên nhân thất bại IVF": "Finding the causes of IVF failure",
  "Cẩm nang": "Guides",
  "Tin tức": "News",
  "Tin mới nhất": "Latest news",
  "Tin chuyên môn": "Medical news",
  "Gọi 1900 1965": "Call 1900 1965",
  "Trung tâm Hỗ trợ sinh sản Bệnh viện Đông Đô": "Fertility Center, Đông Đô Hospital",
  "Hiện thực hoá": "Making the",
  "giấc mơ": "dream",
  "đón con yêu": "of welcoming your baby come true",
  "Chuyên gia 20+ năm kinh nghiệm": "Experts with 20+ years of experience",
  "Phòng Lab chuẩn ISO 6": "ISO 6-standard lab",
  "Tiên phong công nghệ: Piezo ICSI,": "Technology pioneer: Piezo ICSI,",
  "Lối thăm khám riêng, bảo mật thông tin tuyệt đối": "Private examination route, absolute confidentiality of your information",
  "em bé chào đời mỗi năm": "babies born each year",
  "khách hàng tiếp đón mỗi năm": "customers welcomed each year",
  "Quốc gia": "Countries",
  "Ưu đãi mới nhất": "Latest offers",
  "Bảng giá": "Pricing",
  "Đặt lịch hẹn": "Book a visit",
  "Dịch vụ IVF": "IVF services",
  "Khách hàng thành công": "Success stories",
  "Thông tin bệnh viện": "Hospital information",
  "Tin tức & Sự kiện": "News & Events",
  "Đặt lịch khám cùng": "Book a visit with",
  "chuyên gia": "our experts",
  "Tư vấn viên sẽ gọi lại để xác nhận lịch khám cho Quý khách.": "Our advisor will call you back to confirm your appointment.",
  "Trợ lý y tế 24/7, hỗ trợ thủ tục fast-track": "24/7 medical assistant, fast-track procedures",
  "Menu dinh dưỡng riêng, không gian thư giãn": "Private nutrition menu, relaxing space",
  "Thông tin đặt lịch": "Appointment details",
  "Chủ động chọn thời gian thăm khám và bác sĩ đồng hành.": "Choose your visit time and your attending doctor.",
  "Họ và tên": "Full name",
  "Số điện thoại": "Phone number",
  "Ngày khám": "Visit date",
  "Bác sĩ": "Doctor",
  "Theo sắp xếp của trung tâm": "Assigned by the center",
  "BSCKII. Tăng Đức Cương": "Dr. Tăng Đức Cương (Specialist II)",
  "Ths.Bs Ngô Thị Diễm": "MSc. Dr. Ngô Thị Diễm",
  "BSCKII Bùi Đức Linh": "Dr. Bùi Đức Linh (Specialist II)",
  "Bác sĩ Vũ Việt Dũng": "Dr. Vũ Việt Dũng",
  "Bác sĩ Lưu Quang Tuấn Anh": "Dr. Lưu Quang Tuấn Anh",
  "Bác sĩ Trần Văn Phong": "Dr. Trần Văn Phong",
  "Bác sĩ Hoàng Tiến Quyền": "Dr. Hoàng Tiến Quyền",
  "Hoặc gọi ngay": "Or call now",
  "Private Lounge, trợ lý y tế 24/7.": "Private Lounge, 24/7 medical assistant.",
  "Trung tâm hỗ trợ sinh sản": "Fertility center",
  "Công nghệ cao": "with advanced technology",
  "Nơi hội tụ của nhiều bác sĩ, chuyên gia giàu kinh nghiệm trong lĩnh vực Hỗ trợ sinh sản, với quy trình thăm khám, điều trị tiện lợi cùng chi phí hợp lý.": "A gathering place of many doctors and experts with deep experience in assisted reproduction, with convenient examination and treatment processes at reasonable cost.",
  "Đội ngũ chuyên gia": "Expert team",
  "Dẫn dắt bởi BSCKII. Tăng Đức Cương, người đã trực tiếp thực hiện thành công hàng ngàn ca thụ tinh ống nghiệm.": "Led by Dr. Tăng Đức Cương (Specialist II), who has personally performed thousands of successful IVF cases.",
  "Labo do Thạc sĩ Phùng Thị Sơn dẫn dắt, cùng các chuyên gia phôi học giàu kinh nghiệm.": "The lab is led by MSc. Phùng Thị Sơn, together with experienced embryologists.",
  "Tiên phong công nghệ tiên tiến": "Pioneering advanced technology",
  "Ứng dụng thành công Piezo ICSI; đưa lọc rửa tinh trùng LensHooke® CA0 lần đầu tiên có mặt tại Việt Nam.": "Successful application of Piezo ICSI; first to bring LensHooke® CA0 sperm washing to Vietnam.",
  "Ưu tiên chuyên môn, hiệu quả điều trị & dịch vụ": "Prioritizing expertise, treatment outcomes & service",
  "Phác đồ chuẩn hóa, ít ảnh hưởng đến sức khỏe; trợ lý y khoa vững chuyên môn, ân cần, tận tâm.": "Standardized protocols with minimal impact on health; medical assistants who are professionally skilled, attentive and caring.",
  "Tìm hiểu về Đông Đô IVF Center": "Learn more about Đông Đô IVF Center",
  "Xem đội ngũ bác sĩ": "Meet our doctors",
  "Điều trị các": "Treating",
  "ca khó": "difficult cases",
  "Câu chuyện thật của những gia đình đã đón tin vui tại Đông Đô IVF Center sau hành trình hiếm muộn nhiều thử thách.": "Real stories of families who welcomed good news at Đông Đô IVF Center after a challenging journey of infertility.",
  "AMH thấp, dự trữ buồng trứng kém": "Low AMH, poor ovarian reserve",
  "Một thập kỷ mong con, người mẹ có AMH 0,86 đã đón bé Đinh Ngọc Minh Tú.": "After a decade of longing for a child, a mother with an AMH of 0.86 welcomed baby Đinh Ngọc Minh Tú.",
  "Đọc câu chuyện": "Read the story",
  "Thất bại IVF nhiều lần": "Repeated IVF failures",
  "Sau 3 lần thất bại, chị Quyên – anh Thái đón cặp song sinh Bảo Long – Bảo Ngọc chỉ với một lần chuyển phôi.": "After 3 failed attempts, Mrs. Quyên and Mr. Thái welcomed twins Bảo Long and Bảo Ngọc with just one embryo transfer.",
  "Sảy thai liên tiếp": "Recurrent miscarriage",
  "3 lần sảy thai đến niềm vui đón con nhờ IVF.": "From 3 miscarriages to the joy of welcoming a child through IVF.",
  "Tinh trùng dị dạng": "Abnormal sperm morphology",
  "Tinh trùng dị dạng: những bước chân kiên trì với IVF.": "Abnormal sperm morphology: persistent steps with IVF.",
  "Lạc nội mạc tử cung": "Endometriosis",
  "Lạc nội mạc tử cung, hạnh phúc đón con nhờ IVF.": "Endometriosis, the happiness of welcoming a child through IVF.",
  "Hiếm muộn lâu năm": "Long-term infertility",
  "10 năm mỏi mòn, Đông Đô IVF Center thắp lại giấc mơ làm mẹ.": "After 10 weary years, Đông Đô IVF Center rekindled the dream of motherhood.",
  "Xem thêm câu chuyện thành công": "See more success stories",
  "Tư vấn trực tiếp cùng Giám đốc Chuyên môn": "One-on-one consultation with our Medical Director",
  "Thăm khám 1-1 cùng BSCKII Tăng Đức Cương, 20+ năm kinh nghiệm trong lĩnh vực Hỗ Trợ Sinh Sản, tìm hướng đi mới trong hành trình tìm con.": "A 1-on-1 visit with Dr. Tăng Đức Cương (Specialist II), 20+ years of experience in assisted reproduction, finding new directions in your journey to conceive.",
  "“Ông bố nghìn con” đã và đang mang lại niềm hạnh phúc cho hàng vạn gia đình trên khắp Việt Nam.": "“The father of a thousand children” has brought happiness to tens of thousands of families across Vietnam.",
  "Đã từng làm IVF? Để lại số điện thoại, gửi hồ sơ điều trị cũ cho chuyên gia tư vấn.": "Had IVF before? Leave your phone number and send your previous treatment records for expert advice.",
  "Gửi hồ sơ": "Send records",
  "Hỗ trợ sinh sản": "Assisted reproduction",
  "& Chuyên viên phôi học": "& Embryologists",
  "Đông Đô IVF Center là nơi hội tụ của nhiều bác sĩ, chuyên gia giàu kinh nghiệm trong lĩnh vực Hỗ trợ sinh sản.": "Đông Đô IVF Center is a gathering place of many doctors and experts with deep experience in assisted reproduction.",
  "Bác sĩ Hỗ trợ sinh sản": "Fertility doctor",
  "Giám đốc chuyên môn Bệnh viện Đông Đô": "Medical Director of Đông Đô Hospital",
  "Giám đốc Đông Đô IVF Center": "Director of Đông Đô IVF Center",
  "Trưởng khoa Phụ Sản Bệnh viện Đông Đô": "Head of Obstetrics, Đông Đô Hospital",
  "Bác sĩ Sản phụ khoa – Hỗ trợ sinh sản": "Obstetrician-Gynecologist – Assisted reproduction",
  "Thạc sĩ Phùng Thị Sơn": "MSc. Phùng Thị Sơn",
  "Chuyên viên phôi học": "Embryologist",
  "Trưởng Labo – trái tim IVF Center": "Head of Lab – the heart of the IVF Center",
  "Tiến sĩ Đỗ Mạnh Hưng": "PhD. Đỗ Mạnh Hưng",
  "Chuyên gia phôi học": "Embryology expert",
  "ThS. Đỗ Công Thịnh": "MSc. Đỗ Công Thịnh",
  "Chuyên gia phôi học – Labo Đông Đô IVF Center": "Embryology expert – Đông Đô IVF Center Lab",
  "Bác sĩ Hỗ trợ sinh sản – Nam khoa": "Assisted reproduction doctor – Andrology",
  "Đặt lịch khám với bác sĩ": "Book a visit with a doctor",
  "Xem chi tiết đội ngũ": "View team details",
  "Kỹ thuật": "Techniques",
  "Đông Đô IVF Center chú trọng ứng dụng các công nghệ hỗ trợ sinh sản nhằm tối ưu từng bước trong chu kỳ IVF.": "Đông Đô IVF Center focuses on applying assisted reproductive technologies to optimize every step of the IVF cycle.",
  "Hỗ trợ tiêm tinh trùng vào bào tương noãn với độ chính xác cao, đặc biệt có ý nghĩa với noãn nhạy cảm hoặc ca điều trị khó.": "Supports injecting sperm into the egg cytoplasm with high precision, especially meaningful for sensitive eggs or difficult cases.",
  "Vi phẫu trích tinh trùng từ tinh hoàn dưới kính hiển vi phẫu thuật – tia hy vọng cho nam giới vô tinh.": "Microsurgical sperm retrieval from the testis under a surgical microscope – a ray of hope for men with azoospermia.",
  "Hỗ trợ phôi thoát màng bằng Laser (LAH)": "Laser-assisted embryo hatching (LAH)",
  "Kỹ thuật Assisted Hatching giúp tăng khả năng bám dính và cơ hội phôi làm tổ.": "Assisted Hatching technique helps increase the chance of embryo attachment and implantation.",
  "Lọc rửa tinh trùng LensHooke® CA0": "LensHooke® CA0 sperm washing",
  "Lần đầu tiên có mặt tại Việt Nam, giúp giảm mức độ phân mảnh DNA và sàng lọc tinh trùng chất lượng tốt hơn.": "First available in Vietnam, helping reduce DNA fragmentation and select better-quality sperm.",
  "Xem toàn bộ kỹ thuật HTSS": "View all ART techniques",
  "Những câu chuyện đón con yêu": "Success stories of",
  "Thành Công": "welcoming your baby",
  "Hàng ngàn thiên thần đã được sinh ra mỗi năm với sự đồng hành của đội ngũ chuyên gia Đông Đô IVF Center!": "Thousands of angels are born each year with the support of the Đông Đô IVF Center expert team!",
  "Đông Đô IVF Center tiếp đón": "Đông Đô IVF Center welcomes",
  "khách hàng mỗi năm": "customers every year",
  "Tiếp đón hơn 25.000 khách hàng mỗi năm – Đông Đô IVF Center là địa chỉ uy tín được bố mẹ lựa chọn": "Welcoming over 25,000 customers each year – Đông Đô IVF Center is a trusted choice for parents",
  "Video · Kênh YouTube Đông Đô IVF Center": "Video · Đông Đô IVF Center YouTube channel",
  "[IVF – Trao phép màu]": "[IVF – Delivering miracles]",
  "Hồi sinh sau những mất mát, đem đến hy vọng mới cùng Đông Đô IVF Center": "Recovering after losses, bringing new hope with Đông Đô IVF Center",
  "Lạc nội mạc tử cung, hạnh phúc đón con nhờ IVF": "Endometriosis, the happiness of welcoming a child through IVF",
  "Cặp song sinh của Bố Phong mẹ Quyên": "Twins of Mr. Phong and Mrs. Quyên",
  "Bé Đinh Ngọc Minh Tú": "Baby Đinh Ngọc Minh Tú",
  "Bé Bảo Long – Bảo Ngọc": "Babies Bảo Long – Bảo Ngọc",
  "Xem kênh YouTube": "Watch on YouTube",
  "Xem tất cả câu chuyện Em bé Đông Đô": "View all Đông Đô baby stories",
  "Ấn tượng của Đông Đô trên": "Đông Đô in the",
  "Báo chí, Truyền hình": "Press & TV",
  "Xem tất cả bài báo": "View all articles",
  "Chung tay vì một Việt Nam không còn Thalassemia": "Joining hands for a Vietnam free of Thalassemia",
  "Đọc bài viết": "Read article",
  "Ngô Thanh Vân mang thai lần đầu ở tuổi U50": "Ngô Thanh Vân pregnant for the first time at nearly 50",
  "Đông Đô IVF Center lọt “Top 10 Thương hiệu nổi tiếng ASEAN 2025”, khẳng định vị thế y học Việt Nam trên bản đồ quốc tế": "Đông Đô IVF Center named in the “Top 10 Famous Brands ASEAN 2025”, affirming the position of Vietnamese medicine on the international map",
  "Phát hiện 41.000 trẻ mắc dị tật mỗi năm và ‘lối thoát’ từ sàng lọc gene": "41,000 children born with birth defects each year and the ‘way out’ through genetic screening",
  "Địa chỉ": "Address",
  "Tầng 5, số 5 Xã Đàn, Đống Đa, Hà Nội": "5th Floor, 5 Xã Đàn, Đống Đa, Hanoi",
  "Giờ làm việc": "Working hours",
  "7h30 – 17h, từ Thứ 2 đến Chủ nhật": "7:30 – 17:00, Monday to Sunday",
  "(nhánh số 5)": "(branch 5)",
  "Điện thoại": "Phone",
  "Tư vấn": "Consultation",
  "Tổng đài chăm sóc": "Care hotline",
  "Chính sách khách hàng": "Customer policies",
  "Điều khoản sử dụng": "Terms of use",
  "Chính sách bảo mật": "Privacy policy",
  "Dành cho khách hàng": "For customers",
  "Hướng dẫn thủ tục": "Procedure guide",
  "Bản đồ trang web": "Sitemap",
  "Kết nối với chúng tôi": "Connect with us",
  "Công ty Cổ phần Bệnh viện Đông Đô": "Đông Đô Hospital Joint Stock Company",
  "MST: 0104371760": "Tax ID: 0104371760",
  "Ngày cấp: 12/01/2010": "Issued: 12/01/2010",
  "Nơi cấp: Sở KH&ĐT Thành phố Hà Nội": "Issued by: Hanoi Department of Planning and Investment",
  "Các thông tin trên website ivfdongdo.com chỉ dành cho mục đích tham khảo, tra cứu, khuyến nghị Quý khách hàng không tự ý áp dụng.": "The information on ivfdongdo.com is for reference and lookup only; customers are advised not to self-apply it.",
  "Đông Đô IVF Center – Trang chủ": "Đông Đô IVF Center – Home",
  "Tìm kiếm": "Search",
  "Tìm kiếm Kiến thức IVF": "Search IVF knowledge",
  "Bác sĩ Chuyên khoa II": "Specialist Level II Doctor",
  "Bác sĩ Hỗ trợ sinh sản; Giám đốc chuyên môn Bệnh viện Đông Đô, Giám đốc Đông Đô IVF Center - Bệnh viện Đông Đô": "Assisted reproduction doctor; Medical Director of Đông Đô Hospital, Director of Đông Đô IVF Center – Đông Đô Hospital",
  "Bác sĩ Tăng Đức Cương – “Ông bố” của nhiều thế hệ tương lai khỏe mạnh. Gần 20 năm làm việc và không ngừng đóng góp cho lĩnh vực hỗ trợ, chăm sóc sức khỏe sinh sản, bác sĩ Tăng Đức Cương đã và đang mang lại niềm hạnh phúc cho hàng vạn gia đình trên khắp Việt Nam. Nhiều ông bố bà mẹ đến từ các quốc gia khác như Mỹ, Đức, Ba Lan, Dubai, Nhật Bản, Hàn Quốc, Trung Quốc, Ấn Độ… cũng tin tưởng và trao trọng trách vun đắp thế hệ tương lai của mình cho “Ông bố nghìn con”.": "Dr. Tăng Đức Cương – the “father” of many healthy future generations. With nearly 20 years of work and continuous contributions to reproductive health care, Dr. Tăng Đức Cương has brought happiness to tens of thousands of families across Vietnam. Many parents from other countries such as the US, Germany, Poland, Dubai, Japan, Korea, China, India… also trust him with the responsibility of nurturing their future generations as the “father of a thousand children”.",
  "Đông Đô IVF Center là nơi hội tụ của nhiều bác sĩ, chuyên gia giàu kinh nghiệm trong lĩnh vực Hỗ trợ sinh sản. Điển hình là BSCKII. Tăng Đức Cương với gần 20 năm chuyên sâu trong lĩnh vực IVF, người đã trực tiếp thực hiện thành công hàng ngàn ca thụ tinh ống nghiệm.": "Đông Đô IVF Center is a gathering place of many doctors and experts with deep experience in assisted reproduction. A prime example is Dr. Tăng Đức Cương (Specialist II), with nearly 20 years of specialization in IVF, who has personally performed thousands of successful IVF cases.",
  "Thạc sĩ, Bác sĩ": "MSc., Doctor",
  "Thạc sĩ": "MSc.",
  "Tiến sĩ": "PhD",
  "Thạc sĩ, Bác sĩ Ngô Thị Diễm hiện đang đảm nhiệm vị trí Trưởng khoa Hỗ trợ sinh sản, Bác sĩ Sản Phụ khoa tại Đông Đô IVF Center – Bệnh viện Đông Đô. Với hơn 15 năm kinh nghiệm trong lĩnh vực Sản Phụ khoa và Hỗ trợ sinh sản, bác sĩ đã đồng hành cùng nhiều cặp vợ chồng trên hành trình điều trị vô sinh, hiếm muộn và hiện thực hóa ước mơ làm cha mẹ.": "MSc. Dr. Ngô Thị Diễm currently serves as Head of the Assisted Reproduction Department and Obstetrician-Gynecologist at Đông Đô IVF Center – Đông Đô Hospital. With over 15 years of experience in obstetrics-gynecology and assisted reproduction, she has accompanied many couples on their journey of treating infertility and making their dream of becoming parents come true.",
  "Bác sĩ Chuyên khoa II Bùi Đức Linh có hơn 10 năm kinh nghiệm trong lĩnh vực Sản phụ khoa - Hỗ trợ sinh sản, là người đồng hành từ việc tư vấn, chăm sóc sức khỏe sinh sản đến việc chăm sóc thai kỳ cho các mẹ bầu, đặc biệt mát tay trong việc mổ đẻ, được nhiều mẹ bầu tin tưởng, gửi gắm khoảnh khắc đón con yêu chào đời. Bác sĩ Linh đã thực hiện 1000+ ca khâu cổ tử cung dự phòng sinh non.": "Specialist Level II Doctor Bùi Đức Linh has over 10 years of experience in obstetrics-gynecology and assisted reproduction. He accompanies patients from consultation and reproductive health care to pregnancy care, and is especially skilled in cesarean delivery, trusted by many expectant mothers with the moment of welcoming their baby. Dr. Linh has performed 1000+ preventive cervical cerclage procedures to prevent preterm birth.",
  "Thạc sĩ Phùng Thị Sơn hiện là Trưởng Labo tại Đông Đô IVF Center, với hơn 10 năm kinh nghiệm trong lĩnh vực Phôi học lâm sàng và Hỗ trợ sinh sản. Sở hữu nền tảng chuyên môn vững chắc cùng kinh nghiệm đào tạo chuyên sâu tại Cộng hòa Séc, chị trực tiếp dẫn dắt đội ngũ Labo trong công tác nuôi cấy, chăm sóc phôi, góp phần nâng cao chất lượng điều trị IVF.": "MSc. Phùng Thị Sơn is currently Head of the Lab at Đông Đô IVF Center, with over 10 years of experience in clinical embryology and assisted reproduction. With a solid professional foundation and in-depth training in the Czech Republic, she directly leads the Lab team in embryo culture and care, contributing to improved IVF treatment quality.",
  "Tiến sĩ Đỗ Mạnh Hưng có gần 15 năm kinh nghiệm trong lĩnh vực Phôi học lâm sàng và Hỗ trợ sinh sản. Sở hữu nền tảng học thuật chuyên sâu với bằng Tiến sĩ Y sinh phân tử tại Đại học Quốc gia Chonnam (Hàn Quốc), cùng kinh nghiệm nghiên cứu và đào tạo quốc tế, Tiến sĩ đã tham gia phát triển, ứng dụng các kỹ thuật tiên tiến trong đông - rã phôi, góp phần nâng cao hiệu quả điều trị IVF.": "Dr. Đỗ Mạnh Hưng has nearly 15 years of experience in clinical embryology and assisted reproduction. With a deep academic foundation, holding a PhD in Molecular Biomedicine from Chonnam National University (South Korea), and international research and training experience, he has taken part in developing and applying advanced embryo freezing and thawing techniques, helping improve IVF treatment outcomes.",
  "Bác sĩ Vũ Việt Dũng hiện là Bác sĩ Hỗ trợ sinh sản tại Đông Đô IVF Center - Bệnh viện Đông Đô": "Dr. Vũ Việt Dũng is currently an assisted reproduction doctor at Đông Đô IVF Center – Đông Đô Hospital.",
  "Bác sĩ Lưu Quang Tuấn Anh có nền tảng đào tạo chuyên môn trong lĩnh vực Y khoa và Sản phụ khoa, với quá trình học tập, đào tạo chuyên sâu tại Trường Đại học Y Dược Hải Phòng và Bệnh viện Phụ sản Trung ương.": "Dr. Lưu Quang Tuấn Anh has a professional training background in medicine and obstetrics-gynecology, with in-depth study and training at Hai Phong University of Medicine and Pharmacy and the National Hospital of Obstetrics and Gynecology.",
  "ThS. Đỗ Công Thịnh có kinh nghiệm nhiều năm tham gia điều trị và thực hiện thụ tinh trong ống nghiệm thành công cho nhiều cặp vợ chồng hiếm muộn": "MSc. Đỗ Công Thịnh has many years of experience in treatment and in successfully performing in vitro fertilization for many infertile couples.",
  "Bác sĩ Trần Văn Phong hiện là Bác sĩ Sản phụ khoa - Hỗ trợ sinh sản tại Đông Đô IVF Center, Bệnh viện Đông Đô": "Dr. Trần Văn Phong is currently an obstetrician-gynecologist specializing in assisted reproduction at Đông Đô IVF Center, Đông Đô Hospital.",
  "Thăm khám nam khoa cùng bác sĩ Hoàng Tiến Quyền – Bác sĩ Hỗ trợ sinh sản – Nam khoa tại Đông Đô IVF Center. Thế mạnh chuyên môn: thăm khám & điều trị Hỗ trợ sinh sản – Nam khoa chuyên sâu, các rối loạn hoạt động tình dục như rối loạn cương dương…": "Andrology examination with Dr. Hoàng Tiến Quyền – assisted reproduction doctor specializing in andrology at Đông Đô IVF Center. Areas of expertise: in-depth examination and treatment in assisted reproduction and andrology, including sexual function disorders such as erectile dysfunction…",
  "Hơn 15 năm kinh nghiệm": "Over 15 years of experience",
  "Nguyên bác sĩ Bệnh viện E": "Former doctor at E Hospital",
  "Thực hiện hơn 1.000 ca khâu cổ tử cung dự phòng sinh non": "Performed over 1,000 preventive cervical cerclage procedures to prevent preterm birth",
  "Trưởng Labo Đông Đô IVF Center": "Head of the Đông Đô IVF Center Lab",
  "Được đào tạo tại Cộng hòa Séc": "Trained in the Czech Republic",
  "Tiến sĩ Đại học Quốc gia Chonnam (Hàn Quốc)": "PhD from Chonnam National University (South Korea)",
  "Phó trưởng Labo": "Deputy Head of the Lab",
  "Gần 10 năm kinh nghiệm": "Nearly 10 years of experience",
  "Từng được đào tạo tại Bệnh viện Từ Dũ": "Previously trained at Từ Dũ Hospital",
  "2 lần IVF, 4 lần IUI thất bại tại Nhật Bản": "2 IVF and 4 IUI attempts failed in Japan",
  "17 năm mong con, 9 lần IVF thất bại tại Đức": "17 years longing for a child, 9 failed IVF attempts in Germany",
  "7 năm vô sinh không rõ nguyên nhân": "7 years of unexplained infertility",
  "16 năm tìm con do tinh trùng yếu": "16 years searching for a child due to weak sperm",
  "Phép màu IVF sau 2 năm vì tắc vòi trứng": "An IVF miracle after 2 years due to blocked fallopian tubes",
  "Hiếm muộn 6 năm và hai lần mang thai kỳ diệu": "6 years of infertility and two miraculous pregnancies",
  "Nhật Bản": "Japan",
  "Đức": "Germany",
  "Không rõ nguyên nhân": "Unexplained",
  "Tinh trùng yếu": "Weak sperm",
  "Tắc vòi trứng": "Blocked tubes",
  "Hai lần mang thai": "Two pregnancies",
  "năm": "years",
  "Giám đốc chuyên môn Bệnh viện Đông Đô.": "Medical Director of Đông Đô Hospital.",
  "Giám đốc Đông Đô IVF Center.": "Director of Đông Đô IVF Center.",
  "\"Ông Bố\" của nhiều thế hệ tương lai khoẻ mạnh.": "The “father” of many healthy future generations.",
  "Hơn 20 năm kinh nghiệm trong lĩnh vực Hỗ Trợ Sinh Sản.": "Over 20 years of experience in assisted reproduction.",
  "Hơn 13.000 em bé IVF chào đời khoẻ mạnh.": "Over 13,000 healthy IVF babies born.",
  "Trưởng khoa Hỗ trợ sinh sản, Bác sĩ Sản Phụ khoa tại Đông Đô IVF Center – Bệnh viện Đông Đô.": "Head of the Assisted Reproduction Department and Obstetrician-Gynecologist at Đông Đô IVF Center – Đông Đô Hospital.",
  "Hơn 15 năm kinh nghiệm trong lĩnh vực Sản Phụ khoa và Hỗ trợ sinh sản.": "Over 15 years of experience in obstetrics-gynecology and assisted reproduction.",
  "Đồng hành cùng nhiều cặp vợ chồng điều trị vô sinh, hiếm muộn và hiện thực hóa ước mơ làm cha mẹ.": "Accompanies many couples in treating infertility and making their dream of becoming parents come true.",
  "Hơn 10 năm kinh nghiệm trong lĩnh vực Sản phụ khoa - Hỗ trợ sinh sản.": "Over 10 years of experience in obstetrics-gynecology and assisted reproduction.",
  "Đồng hành từ tư vấn, chăm sóc sức khỏe sinh sản đến chăm sóc thai kỳ; đặc biệt mát tay trong mổ đẻ, được nhiều mẹ bầu tin tưởng.": "Accompanies patients from consultation and reproductive health care to pregnancy care; especially skilled in cesarean delivery and trusted by many expectant mothers.",
  "Đã thực hiện 1000+ ca khâu cổ tử cung dự phòng sinh non.": "Has performed 1000+ preventive cervical cerclage procedures to prevent preterm birth.",
  "Hơn 10 năm kinh nghiệm trong lĩnh vực Phôi học lâm sàng và Hỗ trợ sinh sản.": "Over 10 years of experience in clinical embryology and assisted reproduction.",
  "Nền tảng chuyên môn vững chắc, đào tạo chuyên sâu tại Cộng hòa Séc.": "Solid professional foundation with in-depth training in the Czech Republic.",
  "Trực tiếp dẫn dắt đội ngũ Labo trong nuôi cấy, chăm sóc phôi, góp phần nâng cao chất lượng điều trị IVF.": "Directly leads the Lab team in embryo culture and care, helping improve IVF treatment quality.",
  "Gần 15 năm kinh nghiệm trong lĩnh vực Phôi học lâm sàng và Hỗ trợ sinh sản.": "Nearly 15 years of experience in clinical embryology and assisted reproduction.",
  "Bằng Tiến sĩ Y sinh phân tử tại Đại học Quốc gia Chonnam (Hàn Quốc), có kinh nghiệm nghiên cứu và đào tạo quốc tế.": "PhD in Molecular Biomedicine from Chonnam National University (South Korea), with international research and training experience.",
  "Tham gia phát triển, ứng dụng các kỹ thuật tiên tiến trong đông - rã phôi, góp phần nâng cao hiệu quả điều trị IVF.": "Took part in developing and applying advanced embryo freezing and thawing techniques, helping improve IVF treatment outcomes.",
  "Hiện công tác tại Đông Đô IVF Center - Bệnh viện Đông Đô.": "Currently works at Đông Đô IVF Center – Đông Đô Hospital.",
  "Hiện công tác tại Đông Đô IVF Center, Bệnh viện Đông Đô.": "Currently works at Đông Đô IVF Center, Đông Đô Hospital.",
  "Nền tảng đào tạo chuyên môn trong lĩnh vực Y khoa và Sản phụ khoa.": "Professional training background in medicine and obstetrics-gynecology.",
  "Học tập, đào tạo chuyên sâu tại Trường Đại học Y Dược Hải Phòng và Bệnh viện Phụ sản Trung ương.": "In-depth study and training at Hai Phong University of Medicine and Pharmacy and the National Hospital of Obstetrics and Gynecology.",
  "Nhiều năm kinh nghiệm tham gia điều trị và thực hiện thụ tinh trong ống nghiệm thành công cho nhiều cặp vợ chồng hiếm muộn.": "Many years of experience in treatment and in successfully performing in vitro fertilization for many infertile couples.",
  "Công tác tại Đông Đô IVF Center.": "Works at Đông Đô IVF Center.",
  "Thế mạnh chuyên môn: thăm khám & điều trị Hỗ trợ sinh sản – Nam khoa chuyên sâu.": "Areas of expertise: in-depth examination and treatment in assisted reproduction and andrology.",
  "Điều trị các rối loạn hoạt động tình dục như rối loạn cương dương…": "Treats sexual function disorders such as erectile dysfunction…",
  "Xem câu chuyện": "Watch the story",
  "06/02/2025 · 170 lượt xem · Kênh YouTube Đông Đô IVF Center": "06/02/2025 · 170 views · Đông Đô IVF Center YouTube channel",
  "10/06/2024 · 256 lượt xem · Kênh YouTube Đông Đô IVF Center": "10/06/2024 · 256 views · Đông Đô IVF Center YouTube channel",
  "08/06/2024 · 221 lượt xem · Kênh YouTube Đông Đô IVF Center": "08/06/2024 · 221 views · Đông Đô IVF Center YouTube channel",
  "10/07/2024 · 373 lượt xem · Kênh YouTube Đông Đô IVF Center": "10/07/2024 · 373 views · Đông Đô IVF Center YouTube channel",
  "13/02/2025 · 278 lượt xem · Kênh YouTube Đông Đô IVF Center": "13/02/2025 · 278 views · Đông Đô IVF Center YouTube channel",
  "Đóng": "Close",
  "Phát video": "Play video",
  "Danh sách bác sĩ": "Doctor list",
  "Chọn bác sĩ": "Choose a doctor",
  "Ngôn ngữ: Tiếng Việt": "Language: English",
  "Mở menu": "Open menu",
  "Menu chính": "Main menu",
  "Menu di động": "Mobile menu",
  "Hình ảnh Đông Đô IVF Center": "Đông Đô IVF Center images",
  "Bác sĩ Đông Đô IVF Center chúc mừng khách hàng sau thủ thuật": "Doctor at Đông Đô IVF Center congratulating a patient after a procedure",
  "Hai bé song sinh chào đời tại Đông Đô IVF Center": "Twin babies born at Đông Đô IVF Center",
  "Nhân viên Đông Đô IVF Center hỗ trợ khách hàng": "Đông Đô IVF Center staff assisting a customer",
  "Chọn ảnh": "Choose image",
  "Con số nổi bật": "Key figures",
  "Lối tắt": "Shortcuts",
  "Trợ lý y tế Đông Đô IVF Center hỗ trợ khách hàng": "Đông Đô IVF Center medical assistant supporting a customer",
  "Bác sĩ Đông Đô IVF Center chúc mừng khách hàng": "Doctor at Đông Đô IVF Center congratulating a customer",
  "Bé Đinh Ngọc Minh Tú chào đời sau 10 năm mong con": "Baby Đinh Ngọc Minh Tú born after 10 years of hoping for a child",
  "Cặp song sinh Bảo Long – Bảo Ngọc": "Twins Bảo Long – Bảo Ngọc",
  "Gia đình đón con sau nhiều lần sảy thai": "A family welcoming a child after several miscarriages",
  "Gia đình đón con dù tinh trùng dị dạng": "A family welcoming a child despite abnormal sperm morphology",
  "Mẹ bầu từng mắc lạc nội mạc tử cung": "An expectant mother who had endometriosis",
  "Mẹ bầu sau 10 năm hiếm muộn": "An expectant mother after 10 years of infertility",
  "BSCKII. Tăng Đức Cương, Giám đốc Đông Đô IVF Center": "Dr. Tăng Đức Cương (Specialist II), Director of Đông Đô IVF Center",
  "Gửi hồ sơ cũ, nhận tư vấn chuyên gia": "Send previous records, get expert advice",
  "Nhập số điện thoại": "Enter phone number",
  "Xem bác sĩ trước": "Previous doctor",
  "Đội ngũ bác sĩ và chuyên viên phôi học": "Doctors and embryologists",
  "Xem bác sĩ tiếp theo": "Next doctor",
  "Chọn nhóm bác sĩ": "Choose doctor group",
  "Xem kỹ thuật trước": "Previous technique",
  "Các kỹ thuật hỗ trợ sinh sản": "Assisted reproduction techniques",
  "Hệ thống vi thao tác thực hiện Piezo ICSI": "Micromanipulation system performing Piezo ICSI",
  "Kỹ thuật Micro TESE tại Đông Đô IVF Center": "Micro TESE technique at Đông Đô IVF Center",
  "Hỗ trợ phôi thoát màng bằng Laser": "Laser-assisted embryo hatching",
  "Phòng Lab lọc rửa tinh trùng LensHooke CA0": "LensHooke CA0 sperm washing lab",
  "Xem kỹ thuật tiếp theo": "Next technique",
  "Chọn nhóm kỹ thuật": "Choose technique group",
  "Xem video: Tiếp đón hơn 25.000 khách hàng mỗi năm": "Watch video: Welcoming over 25,000 customers each year",
  "Xem video: IVF – Trao phép màu, hồi sinh sau những mất mát": "Watch video: IVF – Delivering miracles, recovering after losses",
  "Khách hàng chia sẻ hành trình đón con khi bị lạc nội mạc tử cung": "A customer sharing her journey of welcoming a child despite endometriosis",
  "Cặp song sinh của bố Phong mẹ Quyên": "Twins of Mr. Phong and Mrs. Quyên",
  "Bé Bảo Long và bé Bảo Ngọc": "Babies Bảo Long and Bảo Ngọc",
  "Đông Đô IVF Center nhận giải ASEAN Award 2025": "Đông Đô IVF Center receiving the ASEAN Award 2025",
  "Bản đồ Đông Đô IVF Center": "Map of Đông Đô IVF Center",
  "Gọi hotline 1900 1965": "Call hotline 1900 1965",
  "Trang chủ Đông Đô IVF Center": "Home – Đông Đô IVF Center",
  "Đông Đô IVF Center – Trung tâm Hỗ trợ sinh sản, Bệnh viện Đông Đô. Đội ngũ chuyên gia gần 20 năm kinh nghiệm IVF, phòng Lab chuẩn ISO 6.": "Đông Đô IVF Center – Fertility Center, Đông Đô Hospital. Expert team with nearly 20 years of IVF experience, ISO 6-standard lab.",
  "2.000+": "2,000+",
  "25.000+": "25,000+",
  "25.000": "25,000",
  "Số điện thoại chưa đúng, vui lòng kiểm tra lại.": "The phone number is not valid, please check it again."
};
var RX=[[/^(\d\d\/\d\d\/\d{4}) \| Kênh YouTube Đông Đô IVF Center$/,'$1 | Đông Đô IVF Center YouTube channel'],[/^(\d\d\/\d\d\/\d{4}) \| (\d+) lượt xem$/,'$1 | $2 views'],[/^Ảnh (\d+) trên (\d+)$/,'Image $1 of $2'],[/^Nhóm (\d+) trên (\d+)$/,'Group $1 of $2']];
var ATTRS=['placeholder','aria-label','alt','title'];
var lang='vi', textOrig=new Map(), attrOrig=new Map(), htmlOrig=new Map(), docOrig=null;
var html=document.documentElement;

function norm(s){return s.replace(/[\u00a0\s]+/g,' ').trim()}
function tr(s){
  var k=norm(s); if(!k) return null;
  if(Object.prototype.hasOwnProperty.call(EN,k)) return EN[k];
  if(k.charAt(k.length-1)==='.'&&Object.prototype.hasOwnProperty.call(EN,k.slice(0,-1))) return EN[k.slice(0,-1)]+'.';
  for(var i=0;i<RX.length;i++) if(RX[i][0].test(k)) return k.replace(RX[i][0],RX[i][1]);
  return null;
}
function skipEl(el){return !el||/^(SCRIPT|STYLE|NOSCRIPT)$/.test(el.nodeName)||(el.closest&&el.closest('[data-en]'))}
function applyText(n){
  if(skipEl(n.parentNode)) return;
  var v=n.nodeValue, t=tr(v); if(t===null||t===norm(v)) return;
  var lead=v.match(/^\s*/)[0], trail=v.match(/\s*$/)[0];
  textOrig.set(n,v); n.nodeValue=(t?lead+t+trail:'');
}
function applyAttr(el,a){
  if(skipEl(el)||!el.hasAttribute(a)) return;
  var v=el.getAttribute(a), t=tr(v); if(t===null||t===v) return;
  var o=attrOrig.get(el)||{}; o[a]=v; attrOrig.set(el,o); el.setAttribute(a,t);
}
function applyHtml(el){
  var t=el.getAttribute('data-en'); if(t===null||htmlOrig.has(el)) return;
  htmlOrig.set(el,el.innerHTML); el.innerHTML=t;
}
function apply(root){
  if(root.nodeType===3){applyText(root);return}
  if(root.nodeType!==1) return;
  if(root.hasAttribute&&root.hasAttribute('data-en')) applyHtml(root);
  root.querySelectorAll('[data-en]').forEach(applyHtml);
  var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null), n;
  while((n=w.nextNode())) applyText(n);
  var list=[root].concat([].slice.call(root.querySelectorAll('[placeholder],[aria-label],[alt],[title]')));
  list.forEach(function(el){ATTRS.forEach(function(a){applyAttr(el,a)})});
}
function applyDoc(){
  var m=document.querySelector('meta[name="description"]');
  docOrig={title:document.title,desc:m?m.getAttribute('content'):null};
  var t=tr(document.title); if(t) document.title=t;
  if(m){var d=tr(m.getAttribute('content')); if(d) m.setAttribute('content',d)}
}
function revert(){
  textOrig.forEach(function(v,n){n.nodeValue=v}); textOrig.clear();
  attrOrig.forEach(function(o,el){for(var a in o) el.setAttribute(a,o[a])}); attrOrig.clear();
  htmlOrig.forEach(function(v,el){el.innerHTML=v}); htmlOrig.clear();
  if(docOrig){document.title=docOrig.title;var m=document.querySelector('meta[name="description"]');if(m&&docOrig.desc!==null)m.setAttribute('content',docOrig.desc);docOrig=null}
}
function ui(){
  var btn=document.querySelector('.nav-lang-btn');
  if(btn){
    var src=document.querySelector('.nav-lang-panel [data-lang="'+lang+'"] .flag');
    btn.innerHTML=(src?src.outerHTML:'')+'<b>'+lang.toUpperCase()+'</b>';
    btn.setAttribute('aria-label',lang==='en'?'Language: English':'Ngôn ngữ: Tiếng Việt');
  }
  document.querySelectorAll('[data-lang]').forEach(function(b){
    var on=b.getAttribute('data-lang')===lang;
    b.classList.toggle('is-on',on); if(on) b.setAttribute('aria-current','true'); else b.removeAttribute('aria-current');
  });
}
function setLang(l,save){
  if(l!==lang){
    if(l==='en'){lang='en';apply(document.body);applyDoc()}
    else{lang='vi';revert()}
    html.setAttribute('lang',l);
  }
  ui();
  if(save!==false){try{localStorage.setItem('ddivf-lang',l)}catch(e){}}
}
new MutationObserver(function(ms){
  if(lang!=='en') return;
  ms.forEach(function(m){
    if(m.type==='childList') m.addedNodes.forEach(function(n){apply(n)});
    else if(m.type==='characterData') applyText(m.target);
    else if(m.type==='attributes') applyAttr(m.target,m.attributeName);
  });
}).observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:ATTRS});

document.addEventListener('click',function(e){
  var b=e.target.closest&&e.target.closest('[data-lang]'); if(!b) return;
  e.preventDefault(); setLang(b.getAttribute('data-lang'));
  if(document.activeElement&&document.activeElement.blur) document.activeElement.blur();
});
window.__t=function(s){var t=lang==='en'?tr(s):null;return t===null?s:t};
window.setSiteLang=setLang;
var saved=null; try{saved=localStorage.getItem('ddivf-lang')}catch(e){}
if(saved==='en') setLang('en',false); else ui();
})();
