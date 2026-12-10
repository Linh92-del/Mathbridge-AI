"""Regenerate 20 original DOCX teaching resources from data.mjs content.
Runtime: Python 3 + python-docx. Run export_data.mjs first.
PDF files are generated from DOCX by LibreOffice (see README).
"""
from pathlib import Path
import json
from docx import Document
from docx.shared import Inches, Pt, RGBColor
from docx.oxml.ns import qn
ROOT=Path(__file__).resolve().parents[1]
data=json.loads((ROOT/'scripts/content.json').read_text())
for lesson in data['lessons']:
 for kind in ['worksheet','answers']:
  doc=Document();sec=doc.sections[0]
  sec.page_width=Inches(8.5);sec.page_height=Inches(11)
  sec.top_margin=sec.bottom_margin=sec.left_margin=sec.right_margin=Inches(1)
  for name,size in [('Normal',12),('Title',18),('Heading 1',15),('Heading 2',13)]:
   sty=doc.styles[name];sty.font.name='Times New Roman';sty.font.size=Pt(size);sty.font.color.rgb=RGBColor(0,0,0)
   sty.paragraph_format.line_spacing=1.1;sty.paragraph_format.space_after=Pt(6)
   if name.startswith('Heading'):sty.paragraph_format.space_before=Pt(12)
  for border in doc.styles['Title'].element.xpath('./w:pPr/w:pBdr/w:bottom'):border.set(qn('w:val'),'nil')
  doc.core_properties.author='MathBridge AI'
  doc.core_properties.title=lesson['title']
  doc.add_paragraph('MathBridge AI',style='Title')
  doc.add_heading(('Phiếu học tập: ' if kind=='worksheet' else 'Đáp án: ')+lesson['title'],1)
  doc.add_paragraph(f"Lớp {lesson['grade']}; mức cơ bản; cập nhật 10/12/2026")
  doc.add_paragraph('Trạng thái: bản nháp chờ giáo viên thẩm định.')
  doc.add_paragraph('Mục tiêu: '+lesson['objective'])
  if kind=='worksheet':doc.add_paragraph('Mã học sinh: __________________  Ngày: ______________')
  doc.add_heading('Cùng thử sức' if kind=='worksheet' else 'Đáp án và cách giải',2)
  for i,q in enumerate(lesson['questions'],1):
   p=doc.add_paragraph();p.add_run(f"Câu {i}. {q['text']}").bold=True;p.paragraph_format.keep_with_next=True
   if kind=='worksheet':
    for j,option in enumerate(q['options']):
     p=doc.add_paragraph(f"{'ABCD'[j]}. {option}");p.paragraph_format.space_after=Pt(2);p.paragraph_format.keep_with_next=j<3
    doc.add_paragraph('Giải thích cách em làm: __________________________________')
   else:
    doc.add_paragraph(f"Đáp án {'ABCD'[q['answer']]}. {q['options'][q['answer']]}")
    doc.add_paragraph(q['explain'])
  if kind=='answers':
   doc.add_heading('Gợi ý khi hỗ trợ học sinh',2)
   doc.add_paragraph('Mời học sinh nói lại cách làm trước khi xem đáp án. Nếu chưa hiểu, quay lại ví dụ trong bài học và thử một câu tương tự. Không dùng ba câu này để kết luận năng lực toàn diện.')
  footer=sec.footer.paragraphs[0]
  footer.text='Nội dung gốc có AI hỗ trợ. MathBridge AI. Giấy phép CC BY 4.0.\nNguồn: bài học mẫu trong website; chưa được giáo viên xác nhận.'
  for r in footer.runs:r.font.size=Pt(9)
  doc.save(ROOT/'resources'/f"{lesson['id']}-{kind}.docx")
print('Created 20 DOCX files')
