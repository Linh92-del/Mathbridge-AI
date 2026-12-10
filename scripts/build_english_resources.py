"""Build editable English counterparts of all 20 library resources.
Requires python-docx. Translated content is in content-en.json.
"""
from pathlib import Path
import json
from docx import Document
from docx.shared import Inches,Pt,RGBColor
from docx.oxml.ns import qn
ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'resources/en';OUT.mkdir(exist_ok=True)
data=json.loads((ROOT/'scripts/content-en.json').read_text())
for lesson in data['lessons']:
 for kind in ['worksheet','answers']:
  doc=Document();sec=doc.sections[0]
  sec.page_width=Inches(8.5);sec.page_height=Inches(11)
  sec.top_margin=sec.bottom_margin=sec.left_margin=sec.right_margin=Inches(1)
  for name,size in [('Normal',12),('Title',18),('Heading 1',15),('Heading 2',13)]:
   sty=doc.styles[name];sty.font.name='Times New Roman';sty.font.size=Pt(size);sty.font.color.rgb=RGBColor(0,0,0)
   sty.paragraph_format.line_spacing=1.1;sty.paragraph_format.space_after=Pt(6)
   if name.startswith('Heading'):sty.paragraph_format.space_before=Pt(12)
   fonts=sty.element.get_or_add_rPr().find(qn('w:rFonts'))
   if fonts is not None:
    for key in list(fonts.attrib):
     if 'Theme' in key:del fonts.attrib[key]
  doc.core_properties.author='MathBridge AI';doc.core_properties.title=lesson['title']
  doc.add_paragraph('MathBridge AI',style='Title')
  doc.add_heading(('Worksheet: ' if kind=='worksheet' else 'Answers: ')+lesson['title'],1)
  doc.add_paragraph(f"Grade {lesson['grade']}; basic level; updated 10 December 2026")
  doc.add_paragraph('Status: draft awaiting teacher review.')
  doc.add_paragraph('Learning goal: '+lesson['objective'])
  if kind=='worksheet':doc.add_paragraph('Student code: __________________  Date: ______________')
  doc.add_heading('Your turn' if kind=='worksheet' else 'Answers and explanations',2)
  for i,q in enumerate(lesson['questions'],1):
   p=doc.add_paragraph();p.add_run(f"Question {i}. {q['text']}").bold=True;p.paragraph_format.keep_with_next=True
   if kind=='worksheet':
    for j,option in enumerate(q['options']):
     p=doc.add_paragraph(f"{'ABCD'[j]}. {option}");p.paragraph_format.space_after=Pt(2);p.paragraph_format.keep_with_next=j<3
    doc.add_paragraph('Explain your method: __________________________________')
   else:
    doc.add_paragraph(f"Answer {'ABCD'[q['answer']]}. {q['options'][q['answer']]}")
    doc.add_paragraph(q['explain'])
  if kind=='answers':
   doc.add_heading('Supporting the learner',2)
   doc.add_paragraph('Invite the student to explain their method before reading the answer. If needed, return to the worked example and try a similar question. Three questions are not enough for a comprehensive assessment.')
  footer=sec.footer.paragraphs[0]
  footer.text='Original AI-assisted content. MathBridge AI. CC BY 4.0.\nSource: sample lessons in the website; teacher review pending.'
  for r in footer.runs:r.font.size=Pt(9)
  doc.save(OUT/f"{lesson['id']}-{kind}.docx")
print('Created 20 English DOCX files')
