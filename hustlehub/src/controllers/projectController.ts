// src/store/projectActions.ts
import { AppDispatch } from '../store';
import axios from 'axios';
import { showSuccessSnackbar, showErrorSnackbar } from '../reducers/projectReducer';
import moment from 'moment-timezone';

interface PostProjectData {
    title: string;
    description: string;
    budget: string | number;
    daysToComplete: string | number;
    deadline: string;
    tags: string[];
    category: string;
}

export const postProject = (formData: PostProjectData) => async (dispatch: AppDispatch) => {
    const payload = {
        ...formData,
        budget: Number(formData.budget),
        daysToComplete: Number(formData.daysToComplete),
        clientId: localStorage.getItem('userId'),
        postedAt: moment(new Date()).format('MMM-DD-YYYY hh:mm A'),
        status: 'open', // Default status
        currentBidCount: 0,
        minimumBid: 0,
        averageBid: 0,
    };

    try {
        await axios.post('http://localhost:5001/api/projects', payload);
        dispatch(showSuccessSnackbar('Project posted successfully!'));
    } catch (error) {
        console.error('Error posting project:', error);
        dispatch(showErrorSnackbar('Failed to post project. Please try again.'));
    }
};
