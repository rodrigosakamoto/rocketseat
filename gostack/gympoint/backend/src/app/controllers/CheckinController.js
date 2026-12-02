import { subDays } from 'date-fns';
import { Op } from 'sequelize';
import Checkin from '../models/Checkin';
import Student from '../models/Student';

class CheckinController {
  async index(req, res) {
    const student = await Student.findByPk(req.params.id);

    if (!student) {
      return res.status(400).json({ error: 'Student not found.' });
    }

    const checkins = await Checkin.findAll({
      where: { student_id: req.params.id },
      include: {
        model: Student,
        as: 'student',
        attributes: ['id', 'name'],
      },
    });
    return res.json(checkins);
  }

  async store(req, res) {
    const student = await Student.findByPk(req.params.id);

    if (!student) {
      return res.status(400).json({ error: 'Student not found' });
    }

    const dateNow = new Date();
    const dateOld = subDays(dateNow, 7);

    const numCheckins = await Checkin.count({
      where: {
        student_id: req.params.id,
        created_at: {
          [Op.between]: [dateOld, dateNow],
        },
      },
    });

    if (numCheckins >= 5) {
      return res
        .status(400)
        .json({ error: 'Maximum amount of checkins reached' });
    }

    const checkinCreate = await Checkin.create({
      student_id: req.params.id,
    });

    const checkin = await Checkin.findByPk(checkinCreate.id, {
      include: [
        {
          model: Student,
          as: 'student',
          attributes: ['id', 'name'],
        },
      ],
    });
    return res.json(checkin);
  }
}

export default new CheckinController();
