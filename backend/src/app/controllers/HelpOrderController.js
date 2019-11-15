import Student from '../models/Student';
import HelpOrder from '../schemas/HelpOrder';

class HelpOrderController {
  async index(req, res) {
    const student = await Student.findByPk(req.params.id);

    if (!student) {
      return res.status(400).json({ error: 'Student not found.' });
    }
    const helporder = await HelpOrder.find({
      student: req.params.id,
    });

    return res.json(helporder);
  }

  async store(req, res) {
    const student = await Student.findByPk(req.params.id);

    if (!student) {
      return res.status(400).json({ error: 'Student not found.' });
    }

    const { question } = req.body;

    const helporder = await HelpOrder.create({
      student: req.params.id,
      question,
    });

    return res.json(helporder);
  }
}

export default new HelpOrderController();
