import Journal from '../models/Journal.js';

export async function createJournal(req, res) {
  try {
    const { journalDate, experience } = req.body;
    const journal = new Journal({ journalDate, experience });
    const newJournal = await journal.save();
    res.status(201).json(newJournal);
  } catch (error) {
    console.error('Error in createJournal controller: ', error);
    res.status(500).json({ message: 'Internal server error.' });
  }
}

export async function getAllJournal(req, res) {
  try {
    const journals = await Journal.find().sort({ createdAt: -1 });
    res.status(200).json(journals);
  } catch (error) {
    console.error('Error in getAllJournal controller: ', error);
    res.status(500).json({ message: 'Internal server error.' });
  }
}

export async function getSingleJournal(req, res) {
  try {
    const { id } = req.params;
    const journals = await Journal.findById(id);

    if (!journals) {
      return res.status(404).json({ message: 'Journal note found!' });
    }

    res.status(200).json(journals);
  } catch (error) {
    console.error('Error in getAllJournal controller: ', error);
    res.status(500).json({ message: 'Internal server error.' });
  }
}

export async function updateJournal(req, res) {
  try {
    const { journalDate, experience } = req.body;
    const updatedjournal = await Journal.findByIdAndUpdate(req.params.id, {
      journalDate,
      experience,
    });

    if (!updatedjournal) {
      return res.status(404).json({ message: 'Journal note found!' });
    }

    res.status(200).json({ message: 'Journal updated successfully!' });
  } catch (error) {
    console.error('Error in updateJournal controller: ', error);
    res.status(500).json({ message: 'Internal server error.' });
  }
}

export async function deleteJournal(req, res) {
  try {
    const journals = await Journal.findByIdAndDelete(req.params.id);

    if (!journals) {
      return res.status(404).json({ message: 'Journal note found!' });
    }

    res.status(200).json({ message: 'Journal deleted successfully!' });
  } catch (error) {
    console.error('Error in deleteJournal controller: ', error);
    res.status(500).json({ message: 'Internal server error.' });
  }
}
