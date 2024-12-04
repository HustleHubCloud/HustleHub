import { AppDispatch } from '../store';
import {
    showSuccessSnackbar,
    showErrorSnackbar,
    resetSnackbar,
    setReviews,
    fetchReviewsStart,
    fetchReviewsFailure,
    fetchReviewByIdStart,
    fetchReviewByIdSuccess,
    fetchReviewByIdFailure,
    deleteReview,
    editReview,
    Review,
} from '../reducers/reviewReducer';

interface PostReviewData {
    rating: number;
    comment: string;
}

interface EditReviewData extends PostReviewData {
    _id: string;
}

export const postReview = (clientId: string, formData: PostReviewData) => async (dispatch: AppDispatch) => {
    try {
        const response = await fetch(`http://localhost:5000/api/clients/${clientId}/review`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ ...formData, clientId }),
        });

        if (!response.ok) throw new Error(await response.text());

        dispatch(showSuccessSnackbar('Review posted successfully!'));
    } catch (error) {
        console.error('Error posting review:', error);
        dispatch(showErrorSnackbar('Failed to post review. Please try again.'));
    }
};

export const fetchReviews = () => async (dispatch: AppDispatch) => {
    try {
        dispatch(fetchReviewsStart());
        const clientId = localStorage.getItem('userId');
        if (!clientId) throw new Error('Client ID is missing');

        const response = await fetch(`http://localhost:5000/api/clients/${clientId}/reviews`, { method: 'GET' });

        if (!response.ok) throw new Error(await response.text());
        const data = await response.json();
        if (Array.isArray(data)) {
            dispatch(setReviews(data));
        } else {
            throw new Error('Invalid API response structure');
        }
    } catch (error) {
        console.error('Error fetching reviews:', error);
        dispatch(fetchReviewsFailure('Failed to fetch reviews. Please try again.'));
    }
};

export const deleteReviewById = (reviewId: string) => async (dispatch: AppDispatch) => {
    try {
        const clientId = localStorage.getItem('userId');
        if (!clientId) throw new Error('Client ID is missing');

        const response = await fetch(`http://localhost:5000/api/clients/${clientId}/review/${reviewId}`, {
            method: 'DELETE',
        });

        if (!response.ok) throw new Error(await response.text());

        dispatch(deleteReview(reviewId));
        dispatch(showSuccessSnackbar('Review deleted successfully!'));
    } catch (error) {
        console.error('Error deleting review:', error);
        dispatch(showErrorSnackbar('Failed to delete review. Please try again.'));
    }
};

export const editReviewById = (updatedReview: EditReviewData) => async (dispatch: AppDispatch) => {
    try {
        const clientId = localStorage.getItem('userId');
        if (!clientId) throw new Error('Client ID is missing');

        const response = await fetch(`http://localhost:5000/api/clients/${clientId}/review/${updatedReview._id}`, {
            method: 'PUT',
            body: JSON.stringify(updatedReview),
        });

        if (!response.ok) throw new Error(await response.text());

        const data = await response.json();
        dispatch(editReview(data));
        dispatch(showSuccessSnackbar('Review updated successfully!'));
    } catch (error) {
        console.error('Error updating review:', error);
        dispatch(showErrorSnackbar('Failed to update review. Please try again.'));
    }
};
